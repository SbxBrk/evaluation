
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.d = a5;
FuzzerInjectionPoint(4);
    this.a = a5;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
const v6 = new F3(-9223372036854775807);
FuzzerInjectionPoint(7);
const v7 = new F3(-9223372036854775807);
FuzzerInjectionPoint(8);
new F3(-9223372036854775807);
FuzzerInjectionPoint(9);
const v13 = (a14, a15) => {
FuzzerInjectionPoint(10);
    const v16 = %WasmStruct();
FuzzerInjectionPoint(11);
    BigInt64Array(4);
FuzzerInjectionPoint(12);
    Float32Array(257);
FuzzerInjectionPoint(13);
    Float64Array(128);
FuzzerInjectionPoint(14);
    return 128;
FuzzerInjectionPoint(15);
};
FuzzerInjectionPoint(16);
/9m\p{Script=Greek}/mdvsgi;
FuzzerInjectionPoint(17);
/a{12z}?/dgi;
FuzzerInjectionPoint(18);
function f29() {
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
const v31 = { ...Date };
FuzzerInjectionPoint(21);
typeof f29 === "object";
FuzzerInjectionPoint(22);
function f36() {
FuzzerInjectionPoint(23);
    let [,v37] = "MIN_SAFE_INTEGER";
FuzzerInjectionPoint(24);
    v37 & v6;
FuzzerInjectionPoint(25);
    for (let v39 = 0; v39 < 5; v39++) {
FuzzerInjectionPoint(26);
        v7["p" + v39] = v39;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    for (let v42 = 0; v42 < 5; v42++) {
FuzzerInjectionPoint(29);
        v42 >>> v42;
FuzzerInjectionPoint(30);
        v42 >> v42;
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    const v51 = new Uint8ClampedArray(1);
FuzzerInjectionPoint(33);
    v51[0] = v51;
FuzzerInjectionPoint(34);
}
FuzzerInjectionPoint(35);
f36();
FuzzerInjectionPoint(36);
f36();
FuzzerInjectionPoint(37);
%OptimizeMaglevOnNextCall(f36);
FuzzerInjectionPoint(38);
f36();
FuzzerInjectionPoint(39);