
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f4(a5, a6) {
FuzzerInjectionPoint(2);
    function f7() {
FuzzerInjectionPoint(3);
        [[a6,arguments],a5];
FuzzerInjectionPoint(4);
    }
FuzzerInjectionPoint(5);
    f7(WeakSet, -1994491108);
FuzzerInjectionPoint(6);
    const v12 = Symbol.toPrimitive;
FuzzerInjectionPoint(7);
    function f13(a14, a15) {
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    new Promise(f13);
FuzzerInjectionPoint(10);
    a5[v12] = f4;
FuzzerInjectionPoint(11);
    a5[1] = a5;
FuzzerInjectionPoint(12);
    const v19 = Array(a5);
FuzzerInjectionPoint(13);
    const v22 = {

        set g(a21) {
FuzzerInjectionPoint(15);
        },

        __proto__: v19,

    };
FuzzerInjectionPoint(18);
    return -1n;
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
WeakSet[Symbol.toPrimitive] = f4;
FuzzerInjectionPoint(21);
function f24(a25, a26) {
FuzzerInjectionPoint(22);
    const v27 = { [WeakSet]: a26 };
FuzzerInjectionPoint(23);
}
FuzzerInjectionPoint(24);
const v30 = new Uint8Array(255);
FuzzerInjectionPoint(25);
v30.find(f24);