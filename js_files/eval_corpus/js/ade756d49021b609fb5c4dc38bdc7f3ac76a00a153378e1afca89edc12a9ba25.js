
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0(a1, a2) {
FuzzerInjectionPoint(2);
    return {};
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
function f4(a5, a6, a7) {
FuzzerInjectionPoint(5);
    a5 - a5;
FuzzerInjectionPoint(6);
    a7 | a7;
FuzzerInjectionPoint(7);
    const v10 = a6 ?? a6;
FuzzerInjectionPoint(8);
    a7 ?? a7;
FuzzerInjectionPoint(9);
    const v14 = new Float64Array(257);
FuzzerInjectionPoint(10);
    v14.g = v14;
FuzzerInjectionPoint(11);
    function f15(a16, a17) {
FuzzerInjectionPoint(12);
        return v10;
FuzzerInjectionPoint(13);
    }
FuzzerInjectionPoint(14);
    v14[Symbol] = f15;
FuzzerInjectionPoint(15);
    v14[134] = v14;
FuzzerInjectionPoint(16);
    const v21 = new Uint16Array(f0);
FuzzerInjectionPoint(17);
    const v22 = v21?.findLast;
FuzzerInjectionPoint(18);
    try { v22(a7); } catch (e) {}
FuzzerInjectionPoint(19);
    try { v22(Float64Array); } catch (e) {}
FuzzerInjectionPoint(20);
    const v25 = Symbol.name;
FuzzerInjectionPoint(21);
    v25.length;
FuzzerInjectionPoint(22);
    const v27 = Symbol.isConcatSpreadable;
FuzzerInjectionPoint(23);
    v27.description;
FuzzerInjectionPoint(24);
    Symbol.for(v25);
FuzzerInjectionPoint(25);
    v21[v27] = 12;
FuzzerInjectionPoint(26);
    const v30 = [-1000000000000.0,-367.81301734010196,-476.74454452527516,-2.6076772957175923e+306,1.7976931348623157e+308,0.11176331082589741,Infinity,1000000.0];
FuzzerInjectionPoint(27);
    let v31;
FuzzerInjectionPoint(28);
    try { v31 = v30.reduceRight(f0); } catch (e) {}
FuzzerInjectionPoint(29);
    v31 ?? v31;
FuzzerInjectionPoint(30);
    f0.e;
FuzzerInjectionPoint(31);
    try { f0(); } catch (e) {}
FuzzerInjectionPoint(32);
    let v35 = f0.c;
FuzzerInjectionPoint(33);
    v35++;
FuzzerInjectionPoint(34);
    return f0;
FuzzerInjectionPoint(35);
}
FuzzerInjectionPoint(36);
const v38 = f4(f4(), f0, f0);
FuzzerInjectionPoint(37);
%OptimizeFunctionOnNextCall(f4);
FuzzerInjectionPoint(38);
f4(v38, v38, v38);
FuzzerInjectionPoint(39);