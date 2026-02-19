
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v2 = [-0.0,-4.0,-1.7976931348623157e+308,-1.0,0.26510910633033125,-0.0,-1.7976931348623157e+308,-3.0,1.346187595213049,-1.3884824493412882e+308];
FuzzerInjectionPoint(2);
const v3 = [-877.6336119545809,Infinity];
FuzzerInjectionPoint(3);
function F4(a6, a7) {
FuzzerInjectionPoint(4);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    a7[3] = 9223372036854775807;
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