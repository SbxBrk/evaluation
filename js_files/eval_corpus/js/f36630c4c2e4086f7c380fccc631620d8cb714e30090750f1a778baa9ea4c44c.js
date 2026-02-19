
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2(a3, a4) {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
const v5 = f2();
FuzzerInjectionPoint(4);
function f6(a7, a8, a9) {
FuzzerInjectionPoint(5);
    a7.e = a7;
FuzzerInjectionPoint(6);
    a8?.constructor;
FuzzerInjectionPoint(7);
    a9.caller = a9;
FuzzerInjectionPoint(8);
    a7 ?? a7;
FuzzerInjectionPoint(9);
    const v12 = a9 ?? a9;
FuzzerInjectionPoint(10);
    v12 ?? v12;
FuzzerInjectionPoint(11);
    const v14 = a8 ?? a8;
FuzzerInjectionPoint(12);
    v14 ?? v14;
FuzzerInjectionPoint(13);
    v14 ?? v14;
FuzzerInjectionPoint(14);
    const v18 = Array();
FuzzerInjectionPoint(15);
    try { v18.reduceRight(a8); } catch (e) {}
FuzzerInjectionPoint(16);
    v18.toString();
FuzzerInjectionPoint(17);
    let v21;
FuzzerInjectionPoint(18);
    try { v21 = v18.find(v5, "cGrV5"); } catch (e) {}
FuzzerInjectionPoint(19);
    v21 ?? v21;
FuzzerInjectionPoint(20);
    v21 ?? v21;
FuzzerInjectionPoint(21);
    const v25 = 103 >>> 103;
FuzzerInjectionPoint(22);
    v25 >>> v25;
FuzzerInjectionPoint(23);
    const v28 = new Float64Array();
FuzzerInjectionPoint(24);
    v28.entries();
FuzzerInjectionPoint(25);
    const v30 = [348.8277428642059];
FuzzerInjectionPoint(26);
    const v31 = { __proto__: v30 };
FuzzerInjectionPoint(27);
    try { v31.reverse(); } catch (e) {}
FuzzerInjectionPoint(28);
    const v33 = Array();
FuzzerInjectionPoint(29);
    try { v33(); } catch (e) {}
FuzzerInjectionPoint(30);
    const v35 = v33?.map;
FuzzerInjectionPoint(31);
    let v36;
FuzzerInjectionPoint(32);
    try { v36 = v35(); } catch (e) {}
FuzzerInjectionPoint(33);
    v36 ?? v36;
FuzzerInjectionPoint(34);
    v36 ?? v36;
FuzzerInjectionPoint(35);
    v33[103] = -0.0;
FuzzerInjectionPoint(36);
    return f6;
FuzzerInjectionPoint(37);
}
FuzzerInjectionPoint(38);
f6(f6, f2, f2);
FuzzerInjectionPoint(39);
const v41 = f6(f2, f6, f6);
FuzzerInjectionPoint(40);
%OptimizeFunctionOnNextCall(f6);
FuzzerInjectionPoint(41);
f6(v41, v5, f6);
FuzzerInjectionPoint(42);