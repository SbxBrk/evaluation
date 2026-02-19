
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [5.928049020774109,2.0];
FuzzerInjectionPoint(2);
function f1(a2, a3) {
FuzzerInjectionPoint(3);
    function f5(a6) {
FuzzerInjectionPoint(4);
        return f5;
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    this.onmessage = f5;
FuzzerInjectionPoint(7);
    return a3;
FuzzerInjectionPoint(8);
}
FuzzerInjectionPoint(9);
try {
FuzzerInjectionPoint(10);
    v0.map(f1, Worker.prototype);
FuzzerInjectionPoint(11);
} catch(e10) {
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);