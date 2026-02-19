
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
try {
FuzzerInjectionPoint(2);
const t0 = "bigint";
FuzzerInjectionPoint(3);
new t0();
FuzzerInjectionPoint(4);
} catch (e) {}
FuzzerInjectionPoint(5);
[0.9675042042911229,0.6805807115859519];
FuzzerInjectionPoint(6);
for (let i7 = 0, i8 = 10; i8; i7++, i8--) {
FuzzerInjectionPoint(7);
    i7--;
FuzzerInjectionPoint(8);
    const v16 = %WasmArray();
FuzzerInjectionPoint(9);
    Reflect.getOwnPropertyDescriptor(Reflect, i8);
FuzzerInjectionPoint(10);
    const v19 = [];
FuzzerInjectionPoint(11);
    try { v19.map(); } catch (e) {}
FuzzerInjectionPoint(12);
    Reflect.apply(("bigint").toUpperCase, "h", v19);
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
30784 - 30784;
FuzzerInjectionPoint(15);
function f26() {
FuzzerInjectionPoint(16);
    let v27 = -163530867;
FuzzerInjectionPoint(17);
    const v28 = v27++;
FuzzerInjectionPoint(18);
    function f29(a30) {
FuzzerInjectionPoint(19);
    }
FuzzerInjectionPoint(20);
    function f31(a32, a33, a34) {
FuzzerInjectionPoint(21);
        a32 ?? a32;
FuzzerInjectionPoint(22);
        a33 ?? a33;
FuzzerInjectionPoint(23);
        a33 ?? a33;
FuzzerInjectionPoint(24);
        a34 ?? a34;
FuzzerInjectionPoint(25);
        const v40 = f29 * 23588;
FuzzerInjectionPoint(26);
        v40 ** v40;
FuzzerInjectionPoint(27);
    }
FuzzerInjectionPoint(28);
    f31("object", v28);
FuzzerInjectionPoint(29);
    f31.d = f31;
FuzzerInjectionPoint(30);
    class C43 {

    }
FuzzerInjectionPoint(32);
}
FuzzerInjectionPoint(33);
f26();
FuzzerInjectionPoint(34);
f26();
FuzzerInjectionPoint(35);
%OptimizeMaglevOnNextCall(f26);
FuzzerInjectionPoint(36);
f26();