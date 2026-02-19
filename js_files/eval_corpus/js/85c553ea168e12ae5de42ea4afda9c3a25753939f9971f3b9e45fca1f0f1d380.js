
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F1() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.valueOf();
FuzzerInjectionPoint(4);
}
FuzzerInjectionPoint(5);
new F1();
FuzzerInjectionPoint(6);
[1024];
FuzzerInjectionPoint(7);
function f7(a8, a9) {
FuzzerInjectionPoint(8);
    return 4096;
FuzzerInjectionPoint(9);
}
FuzzerInjectionPoint(10);
function f11() {
FuzzerInjectionPoint(11);
    return {};
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
let v13 = f11();
FuzzerInjectionPoint(14);
Object.defineProperty(v13, "toString", { writable: true, configurable: true, enumerable: true, value: f7 });
FuzzerInjectionPoint(15);
[-865879.4747004735];
FuzzerInjectionPoint(16);
function f16() {
FuzzerInjectionPoint(17);
    const v17 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(18);
    for (let v18 = 0; v18 < 5; v18++) {
FuzzerInjectionPoint(19);
        v18 * v18;
FuzzerInjectionPoint(20);
        v18 - v18;
FuzzerInjectionPoint(21);
        let v21 = 0;
FuzzerInjectionPoint(22);
        do {
FuzzerInjectionPoint(23);
            let v22 = new WebAssembly.Global({ value: "i32", mutable: true }, 0);
FuzzerInjectionPoint(24);
            v21++;
FuzzerInjectionPoint(25);
        } while ((() => {
FuzzerInjectionPoint(26);
                let v24 = 5;
FuzzerInjectionPoint(27);
                v24--;
FuzzerInjectionPoint(28);
                const v26 = v21 < v24;
FuzzerInjectionPoint(29);
                v26 || v26;
FuzzerInjectionPoint(30);
                return v26;
FuzzerInjectionPoint(31);
            })())
FuzzerInjectionPoint(32);
        v13--;
FuzzerInjectionPoint(33);
        v17[0];
FuzzerInjectionPoint(34);
    }
FuzzerInjectionPoint(35);
    try { new Symbol(); } catch (e) {}
FuzzerInjectionPoint(36);
    const v33 = new Uint8ClampedArray(Float32Array);
FuzzerInjectionPoint(37);
    let v34 = v33[2];
FuzzerInjectionPoint(38);
    v34++;
FuzzerInjectionPoint(39);
    Symbol.toPrimitive.description;
FuzzerInjectionPoint(40);
}
FuzzerInjectionPoint(41);
f16();
FuzzerInjectionPoint(42);
f16();
FuzzerInjectionPoint(43);
%OptimizeMaglevOnNextCall(f16);
FuzzerInjectionPoint(44);
f16();
FuzzerInjectionPoint(45);