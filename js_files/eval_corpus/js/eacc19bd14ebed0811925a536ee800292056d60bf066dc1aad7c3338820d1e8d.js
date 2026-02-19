
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = new Uint32Array();
FuzzerInjectionPoint(2);
const v4 = new Int8Array(9);
FuzzerInjectionPoint(3);
const v5 = [536870888,-12,-4294967296];
FuzzerInjectionPoint(4);
function f6(a7) {
FuzzerInjectionPoint(5);
    const v9 = [];
FuzzerInjectionPoint(6);
    Reflect.apply(v1.sort, v4, v9);
FuzzerInjectionPoint(7);
    return a7;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
v5.toString = f6;
FuzzerInjectionPoint(10);
([9,9,9,9,9]).copyWithin("m", v5);
FuzzerInjectionPoint(11);