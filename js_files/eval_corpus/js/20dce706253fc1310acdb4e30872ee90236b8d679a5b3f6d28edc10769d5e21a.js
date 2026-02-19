
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {
FuzzerInjectionPoint(4);
    a3 ?? a3;
FuzzerInjectionPoint(5);
    const v6 = a4 ?? a4;
FuzzerInjectionPoint(6);
    v6 ?? v6;
FuzzerInjectionPoint(7);
    const v8 = {

        [a3]: a3,

        d: WeakSet,

        [WeakSet]: a4,

        h: a3,

        [a4]: WeakSet,

        b: C0,

    };
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v11 = new Uint8Array(255);
FuzzerInjectionPoint(17);
v11.find(f2);