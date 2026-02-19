
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C0 {

}
FuzzerInjectionPoint(3);
C0.constructor;
FuzzerInjectionPoint(4);
try { C0(); } catch (e) {}
FuzzerInjectionPoint(5);
new C0();
FuzzerInjectionPoint(6);
const v4 = [65536,9007199254740991,16,15,-282546600,-536870912,356095242];
FuzzerInjectionPoint(7);
try { v4.with(C0); } catch (e) {}
FuzzerInjectionPoint(8);
const v6 = [2147483649,257,1073741825,16,1919601945,127,-1069324968];
FuzzerInjectionPoint(9);
([-14,65535,-3,7,-9223372036854775808,255,1024,-9,-9223372036854775807,396604583])[1];
FuzzerInjectionPoint(10);
try { Int32Array(C0, v6, C0); } catch (e) {}
FuzzerInjectionPoint(11);
Int32Array[96];
FuzzerInjectionPoint(12);
try { Uint8ClampedArray.reduce(); } catch (e) {}
FuzzerInjectionPoint(13);
Uint8ClampedArray[2328] = Uint8ClampedArray;
FuzzerInjectionPoint(14);
function f15() {
FuzzerInjectionPoint(15);
    const v17 = { a: -4294967295 };
FuzzerInjectionPoint(16);
    let v18 = 4294967297;
FuzzerInjectionPoint(17);
    v18--;
FuzzerInjectionPoint(18);
    let v21 = "function";
FuzzerInjectionPoint(19);
    const v22 = v21.slice(v21, 128);
FuzzerInjectionPoint(20);
    const v23 = v22?.trimRight;
FuzzerInjectionPoint(21);
    v23.name;
FuzzerInjectionPoint(22);
    try { v23(); } catch (e) {}
FuzzerInjectionPoint(23);
    const v27 = v18 >>> v22;
FuzzerInjectionPoint(24);
    let v28;
FuzzerInjectionPoint(25);
    try { v28 = v22("xvnXh", v27, 128, "xvnXh"); } catch (e) {}
FuzzerInjectionPoint(26);
    const v29 = v28 ?? v28;
FuzzerInjectionPoint(27);
    v29 ?? v29;
FuzzerInjectionPoint(28);
    const v31 = v22[2];
FuzzerInjectionPoint(29);
    v31 == v31;
FuzzerInjectionPoint(30);
    const t28 = "xvnXh";
FuzzerInjectionPoint(31);
    t28[17] = "xvnXh";
FuzzerInjectionPoint(32);
    const v33 = ("xvnXh").c;
FuzzerInjectionPoint(33);
    v33 ?? v33;
FuzzerInjectionPoint(34);
    v33 ?? v33;
FuzzerInjectionPoint(35);
    v33 ?? v33;
FuzzerInjectionPoint(36);
    const t32 = 128;
FuzzerInjectionPoint(37);
    t32[4] = "xvnXh";
FuzzerInjectionPoint(38);
    const v38 = ("xvnXh")[3992];
FuzzerInjectionPoint(39);
    v38 ?? v38;
FuzzerInjectionPoint(40);
    /kbiW/mvg;
FuzzerInjectionPoint(41);
    -(v21--);
FuzzerInjectionPoint(42);
    v17 & v17;
FuzzerInjectionPoint(43);
    v17 - v17;
FuzzerInjectionPoint(44);
}
FuzzerInjectionPoint(45);
f15();
FuzzerInjectionPoint(46);
f15();
FuzzerInjectionPoint(47);
%OptimizeMaglevOnNextCall(f15);
FuzzerInjectionPoint(48);
f15();