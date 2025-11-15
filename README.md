## Enhanced Form-to-JSON Conversion (Handling Multiple Values)

To solve the limitation of multiple values (such as checkbox groups), the conversion logic is enhanced. This updated approach uses the `FormData.getAll()` method.

### Mechanism

The `getAll()` method returns an array of all values associated with a specific key. This correctly captures every selected option in a group.

The logic then checks the length of this returned array. If the array contains only one item, that single value is used directly. Otherwise, the complete array (containing all multiple values) is assigned to the key in the final JSON object.