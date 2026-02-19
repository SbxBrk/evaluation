
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    const v5 = Array();
FuzzerInjectionPoint(3);
    const v7 = {

        get f() {
FuzzerInjectionPoint(5);
            return Array;
FuzzerInjectionPoint(6);
        },

        __proto__: v5,

    };
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
WeakSet[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(11);
function f10(a11, a12) {
FuzzerInjectionPoint(12);
    const v13 = { [WeakSet]: a12 };
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
const v16 = new Uint8Array(255);
FuzzerInjectionPoint(15);
v16.find(f10);