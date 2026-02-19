
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = new Uint8ClampedArray();
FuzzerInjectionPoint(2);
const v4 = /(x)(x)(x)\1*/msgi;
FuzzerInjectionPoint(3);
let v5 = -2147483649;
FuzzerInjectionPoint(4);
v5++;
FuzzerInjectionPoint(5);
function f7() {
FuzzerInjectionPoint(6);
    const v8 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(7);
    v8[v5] ^= v5;
FuzzerInjectionPoint(8);
    const v11 = Int32Array.constructor;
FuzzerInjectionPoint(9);
    try { v11(v4, v5); } catch (e) {}
FuzzerInjectionPoint(10);
    Int32Array[Int32Array] >>>= 3975;
FuzzerInjectionPoint(11);
    for (let v14 = 0; v14 < 5; v14++) {
FuzzerInjectionPoint(12);
        const v15 = v14 - v14;
FuzzerInjectionPoint(13);
        v8[v15];
FuzzerInjectionPoint(14);
        const v20 = {

            set g(a18) {
FuzzerInjectionPoint(16);
                v11.__proto__ = v3;
FuzzerInjectionPoint(17);
                const t1 = {};
FuzzerInjectionPoint(18);
                t1.e = v15;
FuzzerInjectionPoint(19);
            },

        };
FuzzerInjectionPoint(21);
        function f21(a22, a23, a24) {
FuzzerInjectionPoint(22);
            for (const v25 in v3) {
FuzzerInjectionPoint(23);
            }
FuzzerInjectionPoint(24);
        }
FuzzerInjectionPoint(25);
        f21(3975);
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
}
FuzzerInjectionPoint(28);
f7();
FuzzerInjectionPoint(29);
f7();
FuzzerInjectionPoint(30);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(31);
f7();