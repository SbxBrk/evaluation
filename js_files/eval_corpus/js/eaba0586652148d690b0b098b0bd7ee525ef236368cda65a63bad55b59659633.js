
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-5.151322969523314,145.8526308996661,1e-15,Infinity,956.4930344272732,-2.2250738585072014e-308];
FuzzerInjectionPoint(2);
const v3 = [-877.6336119545809,Infinity];
FuzzerInjectionPoint(3);
function F4(a6, a7) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    a7[2] = 9223372036854775807;
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
new F4(v2, v3);
FuzzerInjectionPoint(8);
const v12 = new SharedArrayBuffer(153, { maxByteLength: 1991073765 });
FuzzerInjectionPoint(9);
const v14 = new Uint32Array(v12);
FuzzerInjectionPoint(10);
v14.set(v3);
FuzzerInjectionPoint(11);