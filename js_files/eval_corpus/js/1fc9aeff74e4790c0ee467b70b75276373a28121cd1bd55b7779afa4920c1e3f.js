
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {

    const v2 = Symbol.dispose;

    const v4 = {

        [v2]() {

        },

    };

    using v5 = v4;

    return v5 = v2;

}

Int16Array[Symbol.toPrimitive] = f0;

let v9 = new WebAssembly.Global({ value: "i32", mutable: false }, -2038620981);

try { v9.propertyIsEnumerable(Int16Array); } catch (e) {}