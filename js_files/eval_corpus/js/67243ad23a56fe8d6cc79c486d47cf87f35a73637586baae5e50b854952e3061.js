
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f3() {
FuzzerInjectionPoint(2);
    return 13;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v5 = new WeakMap();
FuzzerInjectionPoint(5);
v5[4294967296];
FuzzerInjectionPoint(6);
let v9 = new f3();
FuzzerInjectionPoint(7);
v9 = 13;
FuzzerInjectionPoint(8);
class C11 {

}
FuzzerInjectionPoint(10);
function f12(a13, a14, a15) {
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
const v16 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([

    0x00, 0x61, 0x73, 0x6D, 0x01, 0x00, 0x00, 0x00, 0x01, 0x01,

    0x00, 0x03, 0x01, 0x00, 0x04, 0x01, 0x00, 0x05, 0x01, 0x00,

    0x06, 0x01, 0x00, 0x07, 0x01, 0x00, 0x09, 0x01, 0x00, 0x0A,

    0x01, 0x00,

])));
FuzzerInjectionPoint(18);
gc();
FuzzerInjectionPoint(19);
function f19() {
FuzzerInjectionPoint(20);
    const v21 = ([-1.7976931348623157e+308,-5.0,-1.0210761528173322e+308,1.7976931348623157e+308,-6.652561934758766e+307,Infinity,448.71442399249327,3.0,-1000000000000.0,5.0]).keys();
FuzzerInjectionPoint(21);
    function f24() {
FuzzerInjectionPoint(22);
        async function f25(a26, a27, a28) {
FuzzerInjectionPoint(23);
        }
FuzzerInjectionPoint(24);
        const v29 = f25();
FuzzerInjectionPoint(25);
        v29.then();
FuzzerInjectionPoint(26);
        v29.then(f25);
FuzzerInjectionPoint(27);
        let v33 = ~Math;
FuzzerInjectionPoint(28);
        for (let i = 0; i < 5; i++) {
FuzzerInjectionPoint(29);
            v33 += 127;
FuzzerInjectionPoint(30);
        }
FuzzerInjectionPoint(31);
    }
FuzzerInjectionPoint(32);
    f24();
FuzzerInjectionPoint(33);
    const v35 = {};
FuzzerInjectionPoint(34);
    const v36 = {};
FuzzerInjectionPoint(35);
    const v37 = {};
FuzzerInjectionPoint(36);
    const t39 = {};
FuzzerInjectionPoint(37);
    t39.d = v21;
FuzzerInjectionPoint(38);
    f24();
FuzzerInjectionPoint(39);
    %OptimizeMaglevOnNextCall(f24);
FuzzerInjectionPoint(40);
    Symbol[Symbol.toPrimitive] = f24;
FuzzerInjectionPoint(41);
    const v43 = {

        [Symbol]() {
FuzzerInjectionPoint(43);
        },

    };
FuzzerInjectionPoint(45);
    Int16Array.name = Int16Array;
FuzzerInjectionPoint(46);
    Uint8ClampedArray.BYTES_PER_ELEMENT = Uint8ClampedArray;
FuzzerInjectionPoint(47);
    function f45(a46) {
FuzzerInjectionPoint(48);
    }
FuzzerInjectionPoint(49);
    function f47(a48, a49, a50) {
FuzzerInjectionPoint(50);
    }
FuzzerInjectionPoint(51);
    return f19;
FuzzerInjectionPoint(52);
}
FuzzerInjectionPoint(53);
f19();
FuzzerInjectionPoint(54);
f19();