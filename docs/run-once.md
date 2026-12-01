# Run once

The **Run once** tab runs actions on a set of devices or entities, one time. Nothing is saved as a rule. It is for jobs you do once, such as adding a batch of devices to an inventory, renaming things, or sending a command to everything of one kind.

## How it works

1. **Choose what to run on.** Pick **Device** or **Entity**, then fill in the same filters a rule uses. By device, each device runs once however many of its entities match.
2. **Check the list.** Untick anything you want to leave out. Entities in a blocked domain, and by device any entity without a device, are listed under **Left out** with the reason. Changing a filter rebuilds the list and ticks everything again.
3. **Add actions** in Home Assistant's action editor, and set how many seconds to wait between items.
4. **Run.** PropSense asks you to confirm the number of items, then runs them one at a time and shows each as done or failed with its error. **Stop after this item** lets the current one finish and runs no more.

An item that fails does not stop the others. **Done** means the actions finished without an error. If a condition stops the actions early, the item also shows as done, and a step with `continue_on_error` hides its own error.

## Template variables

| Variable | By device | By entity |
|---|---|---|
| `name` | the device's name | the entity's name |
| `device_id` | the device | the entity's device, which may be empty |
| `entity_id` | the first matching entity | the entity |
| `entity_ids` | all matching entities on the device | not set |

Inside Run once, `device_id` is a value, so it replaces Home Assistant's `device_id()` template function. Write `{{ device_id }}`.

## Skipping devices another integration already tracks

Some integrations mark a device from another integration by adding an entity of their own to it. Under **Exclude**, open **More filters** and add that integration to **Device also has integration**. Every entity on those devices is then left out.

This works only for integrations that add an entity to the device, and only once the entity exists. The **Integrations** filter is different: it matches where each entity itself comes from.

## An example

To run an action from another integration on each device with a certain label, leaving out those it already tracks: choose **Device**, include the label, exclude that integration under **Device also has integration**, and add the action with `device_id: "{{ device_id }}"`.

A label on a device is passed on to its entities by default, so labelling the device is enough here. By device it still runs once.

## Safety

- Only administrators can use it, and nothing runs until you confirm.
- PropSense matches the selection again when you start. If a ticked item no longer matches, nothing runs and you are asked to refresh.
- Dry run blocks it. Locks, alarm panels and cameras are left out by default. This limits what is selected, not what your actions can call.
- A run holds at most 200 items, and only one runs at a time. It runs beside the rules, so a delay does not hold them up.
- A restart, or saving PropSense's settings, ends a run. It does not resume.
- The actions run for real and PropSense cannot undo them. Try one item first.
