
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

    2 = Map;

}
FuzzerInjectionPoint(4);
C1.prototype = C1;
FuzzerInjectionPoint(5);
try { C1(); } catch (e) {}
FuzzerInjectionPoint(6);
C1[2];
FuzzerInjectionPoint(7);
const v4 = new C1();
FuzzerInjectionPoint(8);
const v5 = v4[2];
FuzzerInjectionPoint(9);
v5.d = v5;
FuzzerInjectionPoint(10);
2.0 ^ 2.0;
FuzzerInjectionPoint(11);
const v10 = -5.0 - -5.0;
FuzzerInjectionPoint(12);
v10 + v10;
FuzzerInjectionPoint(13);
function f12() {
FuzzerInjectionPoint(14);
    let v13 = 4294967296;
FuzzerInjectionPoint(15);
    v13--;
FuzzerInjectionPoint(16);
    const v15 = [-150175.65700318338,41357.99614778522,-7.925147192383583e+307,-1e-15,-310.002061066736,-1.0753367136516623,1.0];
FuzzerInjectionPoint(17);
    v15[1] = v15;
FuzzerInjectionPoint(18);
    const v16 = typeof v15;
FuzzerInjectionPoint(19);
    const v17 = v16.split;
FuzzerInjectionPoint(20);
    v17 ?? v17;
FuzzerInjectionPoint(21);
    v17 ?? v17;
FuzzerInjectionPoint(22);
    let v20;
FuzzerInjectionPoint(23);
    try { v20 = v16.valueOf(); } catch (e) {}
FuzzerInjectionPoint(24);
    const v21 = v20[5];
FuzzerInjectionPoint(25);
    const v22 = v21.blink;
FuzzerInjectionPoint(26);
    try { v22(); } catch (e) {}
FuzzerInjectionPoint(27);
    v21.codePointAt();
FuzzerInjectionPoint(28);
    const v25 = {};
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f12();
FuzzerInjectionPoint(31);
f12();
FuzzerInjectionPoint(32);
%OptimizeMaglevOnNextCall(f12);
FuzzerInjectionPoint(33);
f12();