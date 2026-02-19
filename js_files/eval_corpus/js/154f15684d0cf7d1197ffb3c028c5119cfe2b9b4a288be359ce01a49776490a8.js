
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
class C3 {

}
FuzzerInjectionPoint(6);
class C4 {

}
FuzzerInjectionPoint(8);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(9);
    const v13 = {

        a: 4,

        256: 982628288n,

        [a8]: F0,

        set a(a12) {
FuzzerInjectionPoint(14);
        },

        257: C4,

        6: Map,

        1073741824: C3,

        e: F0,

        ...a7,

    };
FuzzerInjectionPoint(21);
    return v13;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f6(f6());