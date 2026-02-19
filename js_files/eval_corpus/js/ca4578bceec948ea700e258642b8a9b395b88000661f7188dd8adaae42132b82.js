
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = [-0.0,-168.12221336515472,1.7976931348623157e+308,-645304.6166479,0.7979796234793373,-Infinity,0.9397926773028178,1e-15];
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    return -1000000000000.0;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
v1[Symbol.toPrimitive] = f2;
FuzzerInjectionPoint(6);
const v7 = new Float32Array(4);
FuzzerInjectionPoint(7);
v7.fill(v1);
FuzzerInjectionPoint(8);
new Int16Array(v7);
FuzzerInjectionPoint(9);