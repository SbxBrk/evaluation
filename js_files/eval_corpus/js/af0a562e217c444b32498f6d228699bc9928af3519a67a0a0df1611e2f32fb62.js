
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-5.151322969523314,145.8526308996661,1e-15,Infinity,956.4930344272732,-2.2250738585072014e-308];
FuzzerInjectionPoint(2);
const v1 = [-877.6336119545809,Infinity];
FuzzerInjectionPoint(3);
function F2(a4, a5) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    a5[2] = a5;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F2(v0, v1);
FuzzerInjectionPoint(8);
const v11 = new SharedArrayBuffer(153, { maxByteLength: 153 });
FuzzerInjectionPoint(9);
const v13 = new Uint32Array(v11);
FuzzerInjectionPoint(10);
v13.set(v1);
FuzzerInjectionPoint(11);