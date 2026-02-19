
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f1(a2, a3) {
FuzzerInjectionPoint(2);
    return 4096;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4() {
FuzzerInjectionPoint(5);
    return {};
FuzzerInjectionPoint(6);
}
FuzzerInjectionPoint(7);
let v6 = f4();
FuzzerInjectionPoint(8);
Object.defineProperty(v6, "toString", { writable: true, configurable: true, enumerable: true, value: f1 });
FuzzerInjectionPoint(9);
function f8() {
FuzzerInjectionPoint(10);
    const v9 = v6--;
FuzzerInjectionPoint(11);
    v9 - v9;
FuzzerInjectionPoint(12);
    ~v9;
FuzzerInjectionPoint(13);
    const v13 = new Uint8ClampedArray(Float32Array);
FuzzerInjectionPoint(14);
    let v14 = v13[2];
FuzzerInjectionPoint(15);
    v14++;
FuzzerInjectionPoint(16);
    const v17 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(17);
    v17.reverse();
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f8();
FuzzerInjectionPoint(20);
f8();
FuzzerInjectionPoint(21);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(22);
f8();
FuzzerInjectionPoint(23);