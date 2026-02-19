
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F0() {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.h = this;
FuzzerInjectionPoint(4);
    this.h = -19237;
FuzzerInjectionPoint(5);
}
FuzzerInjectionPoint(6);
new F0();
FuzzerInjectionPoint(7);
new F0();
FuzzerInjectionPoint(8);
new F0();
FuzzerInjectionPoint(9);
[-48467,45648,-4,49602,4];
FuzzerInjectionPoint(10);
[268435456,128,883819260,2147483648,-830253214,-8,1777028258];
FuzzerInjectionPoint(11);
[2147483648];
FuzzerInjectionPoint(12);
function F15(a17) {
FuzzerInjectionPoint(13);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(14);
    this.f = 0;
FuzzerInjectionPoint(15);
    function f24() {
FuzzerInjectionPoint(16);
        BigInt64Array instanceof Int8Array;
FuzzerInjectionPoint(17);
        const v26 = %WasmArray();
FuzzerInjectionPoint(18);
        [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(19);
        for (let v29 = 0; v29 < 5; v29++) {
FuzzerInjectionPoint(20);
            v29 - v29;
FuzzerInjectionPoint(21);
            ArrayBuffer.length;
FuzzerInjectionPoint(22);
            const v33 = new Int32Array();
FuzzerInjectionPoint(23);
            try { v33.map(); } catch (e) {}
FuzzerInjectionPoint(24);
            [536870887,6];
FuzzerInjectionPoint(25);
        }
FuzzerInjectionPoint(26);
    }
FuzzerInjectionPoint(27);
    f24();
FuzzerInjectionPoint(28);
    f24();
FuzzerInjectionPoint(29);
    %OptimizeMaglevOnNextCall(f24);
FuzzerInjectionPoint(30);
    f24();
FuzzerInjectionPoint(31);
    class C40 {

        constructor(a42, a43, a44, a45) {
FuzzerInjectionPoint(33);
        }

    }
FuzzerInjectionPoint(35);
    new C40(512, C40, 512, 1887);
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
new F15();
FuzzerInjectionPoint(38);
new F15(-1024);
FuzzerInjectionPoint(39);
new F15();
FuzzerInjectionPoint(40);
function f50(a51) {
FuzzerInjectionPoint(41);
    class C52 {

        static {
FuzzerInjectionPoint(43);
            function f54() {
FuzzerInjectionPoint(44);
            }
FuzzerInjectionPoint(45);
            function f55(a56) {
FuzzerInjectionPoint(46);
                return f50;
FuzzerInjectionPoint(47);
            }
FuzzerInjectionPoint(48);
            const v57 = {};
FuzzerInjectionPoint(49);
            Object.defineProperty(this, -2, { enumerable: true, get: f54, set: f55 });
FuzzerInjectionPoint(50);
        }

    }
FuzzerInjectionPoint(52);
}