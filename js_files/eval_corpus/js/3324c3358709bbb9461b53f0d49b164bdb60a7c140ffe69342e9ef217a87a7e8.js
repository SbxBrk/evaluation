
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
function f2(a3, a4) {

    ~(a3 ?? a3);
FuzzerInjectionPoint(5);
    const v7 = a4 ?? a4;
FuzzerInjectionPoint(6);
    -(v7 ?? v7);
FuzzerInjectionPoint(7);
    const v10 = {

        [a3]: a3,

        [WeakSet]: a4,

        h: a3,

        [a4]: WeakSet,

        b: C0,

    };
FuzzerInjectionPoint(14);
    v10[0];
FuzzerInjectionPoint(15);
}
FuzzerInjectionPoint(16);
const v14 = new Uint8Array(255);

v14.find(f2);