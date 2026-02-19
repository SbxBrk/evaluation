
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [44036,-9223372036854775807,756158249,65537,7,1073741823,-9223372036854775807];
FuzzerInjectionPoint(2);
let v2;
FuzzerInjectionPoint(3);
try { v2 = Math.sign(v0); } catch (e) {}
FuzzerInjectionPoint(4);
let v3 = 2;
FuzzerInjectionPoint(5);
function f6() {
FuzzerInjectionPoint(6);
    for (let v7 = 0; v7 < 5; v7++) {
FuzzerInjectionPoint(7);
        let v8 = 0;
FuzzerInjectionPoint(8);
        do {
FuzzerInjectionPoint(9);
            let v9 = new WebAssembly.Global({ value: "i32", mutable: true }, 0);
FuzzerInjectionPoint(10);
            v8++;
FuzzerInjectionPoint(11);
        } while ((() => {
FuzzerInjectionPoint(12);
                let v11 = 5;
FuzzerInjectionPoint(13);
                v11--;
FuzzerInjectionPoint(14);
                return v8 < v7;
FuzzerInjectionPoint(15);
            })())
FuzzerInjectionPoint(16);
        v3--;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    let v16 = new Uint8ClampedArray(Float32Array);
FuzzerInjectionPoint(19);
    v16[1] = v2;
FuzzerInjectionPoint(20);
    v16++;
FuzzerInjectionPoint(21);
    return f6;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f6();
FuzzerInjectionPoint(24);
f6();
FuzzerInjectionPoint(25);
%OptimizeMaglevOnNextCall(f6);
FuzzerInjectionPoint(26);
f6();
FuzzerInjectionPoint(27);