
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3, a4) {
FuzzerInjectionPoint(2);
    const v8 = {

        ...a3,

        get f() {
FuzzerInjectionPoint(5);
            try { JSON.stringify(this); } catch (e) {}
FuzzerInjectionPoint(6);
        },

    };
FuzzerInjectionPoint(8);
    return v8;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
const v9 = f1();
FuzzerInjectionPoint(11);
function f10() {
FuzzerInjectionPoint(12);
    return v9;
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
function f11(a12) {
FuzzerInjectionPoint(15);
    return a12;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
Object.defineProperty(v9, "toJSON", { configurable: true, get: f10, set: f11 });
FuzzerInjectionPoint(18);
f1(-15n, v9);