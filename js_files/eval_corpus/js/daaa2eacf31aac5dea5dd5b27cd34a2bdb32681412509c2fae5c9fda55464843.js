
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
    return a4;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
f2 >>> Int32Array;
FuzzerInjectionPoint(5);
Int32Array.console;
FuzzerInjectionPoint(6);
for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
(13n).constructor;
FuzzerInjectionPoint(9);
function f13() {
FuzzerInjectionPoint(10);
    return f13;
FuzzerInjectionPoint(11);
}
FuzzerInjectionPoint(12);
function f14() {
FuzzerInjectionPoint(13);
    let v15 = -163530867;
FuzzerInjectionPoint(14);
    v15++;
FuzzerInjectionPoint(15);
    function f17(a18) {
FuzzerInjectionPoint(16);
        return f17;
FuzzerInjectionPoint(17);
    }
FuzzerInjectionPoint(18);
    f17();
FuzzerInjectionPoint(19);
}
FuzzerInjectionPoint(20);
[4294967297,-268435456,15];
FuzzerInjectionPoint(21);
[268435441,1073741824,413411969];
FuzzerInjectionPoint(22);
[-951900643,268435440,-94835773,-4];
FuzzerInjectionPoint(23);
/(?=a){9,10}a/miy;
FuzzerInjectionPoint(24);
class C24 {

}
FuzzerInjectionPoint(26);
class C25 extends C24 {

    static {
FuzzerInjectionPoint(28);
        function f27(a28, a29, a30, a31) {
FuzzerInjectionPoint(29);
        }
FuzzerInjectionPoint(30);
    }

    constructor(a33, a34, a35) {
FuzzerInjectionPoint(32);
        const v36 = %WasmStruct();
FuzzerInjectionPoint(33);
        super();
FuzzerInjectionPoint(34);
        %OptimizeMaglevOnNextCall(C25);
FuzzerInjectionPoint(35);
        const v39 = new Set();
FuzzerInjectionPoint(36);
        function f40() {
FuzzerInjectionPoint(37);
            v39[0];
FuzzerInjectionPoint(38);
            const v45 = {

                p(a43, a44) {
FuzzerInjectionPoint(40);
                },

            };
FuzzerInjectionPoint(42);
            v45.p(f40, 1073741824);
FuzzerInjectionPoint(43);
            return f40;
FuzzerInjectionPoint(44);
        }
FuzzerInjectionPoint(45);
    }

}
FuzzerInjectionPoint(47);
const v47 = new C25();
FuzzerInjectionPoint(48);
new C25(v47, C25, v47);
FuzzerInjectionPoint(49);
new C25();
FuzzerInjectionPoint(50);
new Uint16Array(2338);