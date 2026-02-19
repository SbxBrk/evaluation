
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v3 = [-9223372036854775807,-9007199254740992,417977762,-4294967297,-4,-63690,34479,1073741824];
FuzzerInjectionPoint(5);
v3.unshift(f0);
FuzzerInjectionPoint(6);
const v6 = ({}).constructor;
FuzzerInjectionPoint(7);
v6.preventExtensions(v3);
FuzzerInjectionPoint(8);
v6.entries(v3);
FuzzerInjectionPoint(9);