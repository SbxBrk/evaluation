
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3(a4, a5) {
FuzzerInjectionPoint(2);
    let v7 = ({ b: 1e-15, [Int32Array]: 1e-15 })[105];
FuzzerInjectionPoint(3);
    v7++;
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
f3();
FuzzerInjectionPoint(6);
f3();
FuzzerInjectionPoint(7);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(8);
f3();
FuzzerInjectionPoint(9);
class C13 {

    static #e;

    [2.220446049250313e-16];

    #a;

    536870888 = C13;

    static [2.220446049250313e-16];

}
FuzzerInjectionPoint(16);
C13[536870888];
FuzzerInjectionPoint(17);
C13[536870888] = C13;
FuzzerInjectionPoint(18);
const v20 = new SharedArrayBuffer(257, { maxByteLength: 257 });
FuzzerInjectionPoint(19);
const v21 = new Int32Array(v20);
FuzzerInjectionPoint(20);
v21.reverse();
FuzzerInjectionPoint(21);
v21[61];
FuzzerInjectionPoint(22);
const v26 = new Map();
FuzzerInjectionPoint(23);
v26.set();