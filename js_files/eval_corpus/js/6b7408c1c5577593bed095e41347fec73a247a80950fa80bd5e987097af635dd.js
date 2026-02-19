
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8Array();
FuzzerInjectionPoint(2);
function f4(a5) {
FuzzerInjectionPoint(3);
    v3[809];
FuzzerInjectionPoint(4);
    for (const v9 in "toTimeString") {
FuzzerInjectionPoint(5);
        function F10(a12, a13, a14) {
FuzzerInjectionPoint(6);
            if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
        }
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    this.console;
FuzzerInjectionPoint(10);
    this[10] = Uint8ClampedArray;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
f4();
FuzzerInjectionPoint(13);
f4();
FuzzerInjectionPoint(14);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(15);
f4();
FuzzerInjectionPoint(16);