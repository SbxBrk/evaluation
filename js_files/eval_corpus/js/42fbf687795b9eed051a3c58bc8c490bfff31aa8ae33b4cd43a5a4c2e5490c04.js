
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function F3(a5) {
FuzzerInjectionPoint(2);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(3);
    this.f = 0;
FuzzerInjectionPoint(4);
    function f12() {
FuzzerInjectionPoint(5);
        BigInt64Array instanceof Int8Array;
FuzzerInjectionPoint(6);
        const v14 = %WasmArray();
FuzzerInjectionPoint(7);
        [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(8);
        for (let v17 = 0; v17 < 5; v17++) {
FuzzerInjectionPoint(9);
            v17 - v17;
FuzzerInjectionPoint(10);
            ArrayBuffer.length;
FuzzerInjectionPoint(11);
            const v21 = new Int32Array();
FuzzerInjectionPoint(12);
            try { v21.map(); } catch (e) {}
FuzzerInjectionPoint(13);
            [536870887,6];
FuzzerInjectionPoint(14);
        }
FuzzerInjectionPoint(15);
    }
FuzzerInjectionPoint(16);
    f12();
FuzzerInjectionPoint(17);
    f12();
FuzzerInjectionPoint(18);
    %OptimizeMaglevOnNextCall(f12);
FuzzerInjectionPoint(19);
    f12();
FuzzerInjectionPoint(20);
    class C28 {

        constructor(a30, a31, a32, a33) {
FuzzerInjectionPoint(22);
        }

    }
FuzzerInjectionPoint(24);
    new C28(512, C28, 512, 1887);
FuzzerInjectionPoint(25);
}
FuzzerInjectionPoint(26);
new F3();
FuzzerInjectionPoint(27);
new F3(-1024);
FuzzerInjectionPoint(28);
new F3();
FuzzerInjectionPoint(29);
function f38(a39) {
FuzzerInjectionPoint(30);
    class C40 {

        static {
FuzzerInjectionPoint(32);
            function f42() {
FuzzerInjectionPoint(33);
            }
FuzzerInjectionPoint(34);
            function f43(a44) {
FuzzerInjectionPoint(35);
                return f38;
FuzzerInjectionPoint(36);
            }
FuzzerInjectionPoint(37);
            const v45 = {};
FuzzerInjectionPoint(38);
            Object.defineProperty(this, -2, { enumerable: true, get: f42, set: f43 });
FuzzerInjectionPoint(39);
        }

    }
FuzzerInjectionPoint(41);
}