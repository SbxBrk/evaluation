
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2, a3) {
FuzzerInjectionPoint(2);
    const v4 = [5.928049020774109,2.0];
FuzzerInjectionPoint(3);
    function f5(a6, a7) {
FuzzerInjectionPoint(4);
        function f9(a10) {
FuzzerInjectionPoint(5);
        }
FuzzerInjectionPoint(6);
        this.onmessage = f9;
FuzzerInjectionPoint(7);
    }
FuzzerInjectionPoint(8);
    try {
FuzzerInjectionPoint(9);
        v4.map(f5, Worker.prototype);
FuzzerInjectionPoint(10);
    } catch(e14) {
FuzzerInjectionPoint(11);
    }
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f0();
FuzzerInjectionPoint(14);
f0();
FuzzerInjectionPoint(15);
%OptimizeFunctionOnNextCall(f0);
FuzzerInjectionPoint(16);
f0();
FuzzerInjectionPoint(17);