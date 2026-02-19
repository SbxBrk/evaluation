
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
let v0 = 9223372036854775807n;
FuzzerInjectionPoint(2);
const v5 = new Int16Array(104);
FuzzerInjectionPoint(3);
class C7 extends Uint8Array {

    constructor(a9, a10, a11) {
FuzzerInjectionPoint(5);
        super();
FuzzerInjectionPoint(6);
        new Uint8Array(v5);
FuzzerInjectionPoint(7);
    }

}
FuzzerInjectionPoint(9);
const v13 = new C7(104, C7, Uint8Array);
FuzzerInjectionPoint(10);
let v16 = -1405782032;
FuzzerInjectionPoint(11);
-104;
FuzzerInjectionPoint(12);
[[Uint8Array,6n,v13,v5],v0,Int16Array];
FuzzerInjectionPoint(13);
[v16,v0] = [Int16Array,-39862,Uint8Array];
FuzzerInjectionPoint(14);
gc();
FuzzerInjectionPoint(15);
new Int16Array(1000);
FuzzerInjectionPoint(16);
new Uint16Array(16);
FuzzerInjectionPoint(17);
new Int32Array(0);
FuzzerInjectionPoint(18);
function f36(a37, a38, a39) {
FuzzerInjectionPoint(19);
    const v43 = {

        [a37](a41, a42) {
FuzzerInjectionPoint(21);
        },

        f: a38,

    };
FuzzerInjectionPoint(24);
}
FuzzerInjectionPoint(25);
f36();
FuzzerInjectionPoint(26);
f36();
FuzzerInjectionPoint(27);
%OptimizeFunctionOnNextCall(f36);
FuzzerInjectionPoint(28);
f36();