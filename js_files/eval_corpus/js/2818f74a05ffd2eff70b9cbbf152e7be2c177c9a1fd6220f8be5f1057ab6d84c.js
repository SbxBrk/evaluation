
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f3(a4, a5) {
FuzzerInjectionPoint(4);
    const v6 = {

        [a4]: a4,

        d: WeakSet,

        [WeakSet]: a5,

        h: "Dpc",

        [a5]: WeakSet,

        b: C0,

    };
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f3(C0, C0);
FuzzerInjectionPoint(14);
const v10 = new Uint8Array(255);
FuzzerInjectionPoint(15);
v10.find(f3);