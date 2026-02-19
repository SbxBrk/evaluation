
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [2147483647,9007199254740990,-1270423985,-13,536870912,10000,529911671];
FuzzerInjectionPoint(2);
class C2 {

}
FuzzerInjectionPoint(4);
function f4(a5, a6) {
FuzzerInjectionPoint(5);
    const v7 = a5 ?? a5;
FuzzerInjectionPoint(6);
    const v8 = a6 ?? a6;
FuzzerInjectionPoint(7);
    v8 ?? v8;
FuzzerInjectionPoint(8);
    const v13 = {

        [v1](a11, a12) {
FuzzerInjectionPoint(10);
            super[Int32Array] = v1;
FuzzerInjectionPoint(11);
        },

        [a5]: a5,

        d: v7,

        [WeakSet]: a6,

        h: a5,

        [a6]: WeakSet,

        b: C2,

    };
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v16 = new Uint8Array(255);
FuzzerInjectionPoint(21);
v16.find(f4);