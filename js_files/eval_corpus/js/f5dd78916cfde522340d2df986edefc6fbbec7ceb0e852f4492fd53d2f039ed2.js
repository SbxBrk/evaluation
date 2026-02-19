
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v1 = /x/vs;
FuzzerInjectionPoint(2);
function f2() {
FuzzerInjectionPoint(3);
    const v3 = v1 >= 255;
FuzzerInjectionPoint(4);
    if (v3) {
FuzzerInjectionPoint(5);
        ReferenceError = f2;
FuzzerInjectionPoint(6);
        -256n << -256n;
FuzzerInjectionPoint(7);
        const v9 = { maxByteLength: 536870887 };
FuzzerInjectionPoint(8);
        new Uint8ClampedArray();
FuzzerInjectionPoint(9);
        Uint8Array.h = Uint8Array;
FuzzerInjectionPoint(10);
        new Uint8Array();
FuzzerInjectionPoint(11);
        const v13 = new Uint8Array();
FuzzerInjectionPoint(12);
        new Float64Array(v13, 255, 255);
FuzzerInjectionPoint(13);
        const v17 = /abc?/musg;
FuzzerInjectionPoint(14);
        const v18 = /W/dsgi;
FuzzerInjectionPoint(15);
        const v19 = /ab\b\d\bcd/mvsgi;
FuzzerInjectionPoint(16);
        v19.b = v19;
FuzzerInjectionPoint(17);
        v19.slice = v19;
FuzzerInjectionPoint(18);
        function f20(a21, a22) {
FuzzerInjectionPoint(19);
            const v23 = { ...v18 };
FuzzerInjectionPoint(20);
            v17.c = v17;
FuzzerInjectionPoint(21);
            return v3;
FuzzerInjectionPoint(22);
        }
FuzzerInjectionPoint(23);
        class C24 {

            #b;

        }
FuzzerInjectionPoint(26);
        new C24();
FuzzerInjectionPoint(27);
        new C24();
FuzzerInjectionPoint(28);
        new C24();
FuzzerInjectionPoint(29);
        Object.defineProperty(f20, "dotAll", { writable: true, enumerable: true, value: 1 });
FuzzerInjectionPoint(30);
        const v28 = f20(v18);
FuzzerInjectionPoint(31);
        v28 ?? v28;
FuzzerInjectionPoint(32);
        const v30 = v17.__proto__;
FuzzerInjectionPoint(33);
        f20(v30, f20);
FuzzerInjectionPoint(34);
        f20(v30, f20);
FuzzerInjectionPoint(35);
        f20(v19, v17);
FuzzerInjectionPoint(36);
    }
FuzzerInjectionPoint(37);
    return v3;
FuzzerInjectionPoint(38);
}
FuzzerInjectionPoint(39);
f2();
FuzzerInjectionPoint(40);
f2();
FuzzerInjectionPoint(41);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(42);
f2();
FuzzerInjectionPoint(43);
%OptimizeFunctionOnNextCall(f2);
FuzzerInjectionPoint(44);
f2();