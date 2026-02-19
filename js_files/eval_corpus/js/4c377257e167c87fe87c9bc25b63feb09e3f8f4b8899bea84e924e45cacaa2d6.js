
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [0.10365642036746081,1.0,1.704426133246068e+308,0.9202189473994989,0.053049311772235264];
FuzzerInjectionPoint(2);
function f4() {
FuzzerInjectionPoint(3);
    function f5(a6, a7, a8) {
FuzzerInjectionPoint(4);
        a7 / a7;
FuzzerInjectionPoint(5);
        Math.atan(v0);
FuzzerInjectionPoint(6);
        Math.floor(BigInt64Array);
FuzzerInjectionPoint(7);
        return arguments;
FuzzerInjectionPoint(8);
    }
FuzzerInjectionPoint(9);
    const v14 = f5(BigInt64Array, 256);
FuzzerInjectionPoint(10);
    for (let v16 = 0; v16 < 5; v16++) {
FuzzerInjectionPoint(11);
        const v17 = new Uint16Array();
FuzzerInjectionPoint(12);
        v17.forEach(f5);
FuzzerInjectionPoint(13);
        const v20 = v16++;
FuzzerInjectionPoint(14);
        const v21 = v20 | v20;
FuzzerInjectionPoint(15);
        Math.pow(64) <= v21;
FuzzerInjectionPoint(16);
        class C25 extends WeakSet {

            #toString(a27, a28, a29) {
FuzzerInjectionPoint(18);
            }

            static {
FuzzerInjectionPoint(20);
                try {
FuzzerInjectionPoint(21);
                    this.#toString();
FuzzerInjectionPoint(22);
                } catch(e32) {
FuzzerInjectionPoint(23);
                }
FuzzerInjectionPoint(24);
            }

        }
FuzzerInjectionPoint(26);
        try { v20.subarray(f5, BigInt64Array, C25, v14); } catch (e) {}
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    return v14;
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f4();
FuzzerInjectionPoint(31);
f4();
FuzzerInjectionPoint(32);
%OptimizeMaglevOnNextCall(f4);
FuzzerInjectionPoint(33);
f4();