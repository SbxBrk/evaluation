
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new Float32Array(1);
FuzzerInjectionPoint(2);
Object.defineProperty(v4, 0, { writable: true, configurable: true, enumerable: true, value: Float32Array });
FuzzerInjectionPoint(3);
try {
FuzzerInjectionPoint(4);
    Float32Array(1);
FuzzerInjectionPoint(5);
} catch(e7) {
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
const v9 = {};
FuzzerInjectionPoint(8);
new Uint16Array(4);
FuzzerInjectionPoint(9);
let v15;
FuzzerInjectionPoint(10);
try { v15 = v9.p(-15); } catch (e) {}
FuzzerInjectionPoint(11);
Float32Array instanceof Float64Array;
FuzzerInjectionPoint(12);
const t10 = 1;
FuzzerInjectionPoint(13);
t10.toString = v15;
FuzzerInjectionPoint(14);
const t13 = 1;
FuzzerInjectionPoint(15);
delete t13.buffer;
FuzzerInjectionPoint(16);
const v20 = v15 << 7973;
FuzzerInjectionPoint(17);
-(-4) ^ v20;
FuzzerInjectionPoint(18);
function f23() {
FuzzerInjectionPoint(19);
    return Uint16Array;
FuzzerInjectionPoint(20);
}
FuzzerInjectionPoint(21);
[-4294967297,-4294967295,4294967297,7];
FuzzerInjectionPoint(22);
[1];
FuzzerInjectionPoint(23);
[8,-64915,6,-3128,46521];
FuzzerInjectionPoint(24);
function f27() {
FuzzerInjectionPoint(25);
    const v28 = [11,-46062,11,8402];
FuzzerInjectionPoint(26);
    for (let v29 = 0; v29 < 5; v29++) {
FuzzerInjectionPoint(27);
        const v30 = v28[v29];
FuzzerInjectionPoint(28);
        v30 >>> v30;
FuzzerInjectionPoint(29);
    }
FuzzerInjectionPoint(30);
}
FuzzerInjectionPoint(31);
f27();
FuzzerInjectionPoint(32);
f27();
FuzzerInjectionPoint(33);
for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(34);
    let v35 = new WebAssembly.Tag({parameters: ["i64", "i32", "i32", "i32"]});
FuzzerInjectionPoint(35);
    7 < 7;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
Symbol.iterator;
FuzzerInjectionPoint(38);
%OptimizeMaglevOnNextCall(f27);
FuzzerInjectionPoint(39);
f27();
FuzzerInjectionPoint(40);