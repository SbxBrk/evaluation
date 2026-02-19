
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-5.151322969523314,145.8526308996661,1e-15,Infinity,956.4930344272732,-2.2250738585072014e-308];
FuzzerInjectionPoint(2);
const v3 = [-877.6336119545809,Infinity];
FuzzerInjectionPoint(3);
v3.pop();
FuzzerInjectionPoint(4);
function F5(a7, a8) {
FuzzerInjectionPoint(5);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(6);
    a8[2] = 9223372036854775807;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
new F5(v2, v3);
FuzzerInjectionPoint(9);
const v13 = new SharedArrayBuffer(153, { maxByteLength: 1991073765 });
FuzzerInjectionPoint(10);
const v15 = new Uint32Array(v13);
FuzzerInjectionPoint(11);
v15.set(v3);
FuzzerInjectionPoint(12);