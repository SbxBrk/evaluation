
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = /W/dsgi;
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    const v2 = [1.0];
FuzzerInjectionPoint(4);
    class C3 {

        constructor(a5, a6) {
FuzzerInjectionPoint(6);
            a6[0] = a6;
FuzzerInjectionPoint(7);
            const v8 = constructor();
FuzzerInjectionPoint(8);
            v8.parseInt(v8, a5);
FuzzerInjectionPoint(9);
        }

    }
FuzzerInjectionPoint(11);
    new C3(v2, v2);
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
Object.defineProperty(v0, "toString", { writable: true, value: f1 });
FuzzerInjectionPoint(14);
function f11(a12, a13) {
FuzzerInjectionPoint(15);
    return a13;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
const t16 = f11.constructor;
FuzzerInjectionPoint(18);
t16(v0);