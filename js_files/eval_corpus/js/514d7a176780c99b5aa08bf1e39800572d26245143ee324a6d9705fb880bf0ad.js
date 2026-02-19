
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = Array(Array);
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    Worker(Worker, Array);
FuzzerInjectionPoint(4);
    return f2;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
function f5(a6) {
FuzzerInjectionPoint(7);
    let v7;
FuzzerInjectionPoint(8);
    try { v7 = a6.concat(); } catch (e) {}
FuzzerInjectionPoint(9);
    return v7;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
Object.defineProperty(v1, 1, { enumerable: true, get: f2, set: f5 });
FuzzerInjectionPoint(12);
v1[1] = v1;
FuzzerInjectionPoint(13);