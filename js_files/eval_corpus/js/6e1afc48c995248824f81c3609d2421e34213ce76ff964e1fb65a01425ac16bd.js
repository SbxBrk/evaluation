
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
class C1 {

}
FuzzerInjectionPoint(5);
function f5(a6, a7, a8) {
FuzzerInjectionPoint(6);
    const v10 = {

        257: C1,

        6: Map,

        1073741824: C0,

        [982628288n]: Int8Array,

        e: 10,

        ...a6,

    };
FuzzerInjectionPoint(14);
    return v10;
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
f5(f5(982628288n, f5, Int8Array));