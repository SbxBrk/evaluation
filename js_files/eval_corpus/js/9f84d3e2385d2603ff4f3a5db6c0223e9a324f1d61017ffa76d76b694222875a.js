
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0(a2) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
new Int32Array();
FuzzerInjectionPoint(5);
Int32Array ?? Int32Array;
FuzzerInjectionPoint(6);
new Float64Array();
FuzzerInjectionPoint(7);
new BigUint64Array();
FuzzerInjectionPoint(8);
-Uint32Array;
FuzzerInjectionPoint(9);
0.3491669444030002 - 0.3491669444030002;
FuzzerInjectionPoint(10);
Math.sign();

F0.f;
FuzzerInjectionPoint(12);
function f25(a26) {
FuzzerInjectionPoint(13);
    const v29 = {

        4: a26,

        [-4294967295](a28) {
FuzzerInjectionPoint(16);
        },

    };
FuzzerInjectionPoint(18);
    v29[65536] = v29;
FuzzerInjectionPoint(19);
    return v29;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
f25();
FuzzerInjectionPoint(22);
f25();
FuzzerInjectionPoint(23);
%OptimizeFunctionOnNextCall(f25);
FuzzerInjectionPoint(24);
f25();