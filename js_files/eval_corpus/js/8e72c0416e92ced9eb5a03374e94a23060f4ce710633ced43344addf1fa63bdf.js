
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1() {
FuzzerInjectionPoint(2);
    return this;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f2(a3) {
FuzzerInjectionPoint(5);
    return a3;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
Object.defineProperty(this, "c", { configurable: true, enumerable: true, get: f1, set: f2 });
FuzzerInjectionPoint(8);
for (let v4 = 0; v4 < 5; v4++) {
FuzzerInjectionPoint(9);
    delete this.c;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);