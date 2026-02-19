
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const t0 = ([4,-61572,9,1957989437,1073741824,128,-2]).__proto__;
FuzzerInjectionPoint(2);
t0[0] = -9.669007513562892e+307;
FuzzerInjectionPoint(3);
const v4 = Array();
FuzzerInjectionPoint(4);
function f5() {
FuzzerInjectionPoint(5);
    Worker(Worker, v4);
FuzzerInjectionPoint(6);
    return v4;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
function f8(a9) {
FuzzerInjectionPoint(9);
    try { a9.indexOf(); } catch (e) {}
FuzzerInjectionPoint(10);
    return f5;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
Object.defineProperty(v4, 1, { enumerable: true, get: f5, set: f8 });
FuzzerInjectionPoint(13);
v4[1] = v4;
FuzzerInjectionPoint(14);