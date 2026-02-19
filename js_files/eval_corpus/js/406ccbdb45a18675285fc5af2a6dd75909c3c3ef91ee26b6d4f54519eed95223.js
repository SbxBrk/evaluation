
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v4 = new SharedArrayBuffer(4, { maxByteLength: 1073741823 });
FuzzerInjectionPoint(2);
const v6 = new Float32Array(v4);
FuzzerInjectionPoint(3);
function f7() {
FuzzerInjectionPoint(4);
    const v8 = /a\S/dvy;
FuzzerInjectionPoint(5);
    new Float32Array(v6);
FuzzerInjectionPoint(6);
    /X\u{12345}?/mvsgiy;
FuzzerInjectionPoint(7);
    const v11 = /o(?:ab|cde)/msg;
FuzzerInjectionPoint(8);
    /(ab|cde)/mdvgy;
FuzzerInjectionPoint(9);
    const v13 = {};
FuzzerInjectionPoint(10);
    v8 ** v8;
FuzzerInjectionPoint(11);
    return v11;
FuzzerInjectionPoint(12);
}
FuzzerInjectionPoint(13);
f7();
FuzzerInjectionPoint(14);
f7();
FuzzerInjectionPoint(15);