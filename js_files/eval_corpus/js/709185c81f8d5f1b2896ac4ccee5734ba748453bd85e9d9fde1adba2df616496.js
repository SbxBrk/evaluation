
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    const v3 = [41093,536870912,268435456,-4,1606204286,-714986977,268435456];
FuzzerInjectionPoint(3);
    const v4 = [-37086,256,536870888,-9007199254740991,-8];
FuzzerInjectionPoint(4);
    const v5 = { c: v3, ...v4 };
FuzzerInjectionPoint(5);
    const v7 = {};
FuzzerInjectionPoint(6);
    gc(v7);
FuzzerInjectionPoint(7);
    Math.acos(v7);
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
const v13 = new Uint8Array(255);
FuzzerInjectionPoint(10);
v13.find(f0);
FuzzerInjectionPoint(11);