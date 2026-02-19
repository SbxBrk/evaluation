
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-1000.0,-5.0,-Infinity,-2.2250738585072014e-308,8.050622971918202,0.0];
FuzzerInjectionPoint(2);
const v1 = [1000000.0,4.0,0.8145413466184669,-1.7976931348623157e+308,Infinity];
FuzzerInjectionPoint(3);
function f2(a3) {
FuzzerInjectionPoint(4);
    const v7 = {

        [a3]: v1,

        p(a5, a6) {
FuzzerInjectionPoint(7);
        },

    };
FuzzerInjectionPoint(9);
    return v7;
FuzzerInjectionPoint(10);
}
FuzzerInjectionPoint(11);
function f10(a11) {
FuzzerInjectionPoint(12);
    a11--;
FuzzerInjectionPoint(13);
    a11--;
FuzzerInjectionPoint(14);
    -(a11 ?? a11);
FuzzerInjectionPoint(15);
    const v16 = [9007199254740990,-9007199254740990,256];
FuzzerInjectionPoint(16);
    let v17 = v16.pop();
FuzzerInjectionPoint(17);
    let v18 = v17--;
FuzzerInjectionPoint(18);
    v18--;
FuzzerInjectionPoint(19);
    v17 - v17;
FuzzerInjectionPoint(20);
    const v21 = {};
FuzzerInjectionPoint(21);
    const v22 = v0.length;
FuzzerInjectionPoint(22);
    f2()[0];
FuzzerInjectionPoint(23);
    %PrepareFunctionForOptimization(f2);
FuzzerInjectionPoint(24);
    f2(v22);
FuzzerInjectionPoint(25);
    f2(v22);
FuzzerInjectionPoint(26);
    %OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(27);
    f2(v22);
FuzzerInjectionPoint(28);
    v21.h = v21;
FuzzerInjectionPoint(29);
    Proxy.name;
FuzzerInjectionPoint(30);
    const v30 = new Proxy(v16, v21);
FuzzerInjectionPoint(31);
    v30[1] = v30;
FuzzerInjectionPoint(32);
    const v31 = v30.slice(4294967296);
FuzzerInjectionPoint(33);
    try { v31.reduce(f10); } catch (e) {}
FuzzerInjectionPoint(34);
    v31.push(1997678962n);
FuzzerInjectionPoint(35);
    return v0;
FuzzerInjectionPoint(36);
}
FuzzerInjectionPoint(37);
f10();
FuzzerInjectionPoint(38);
f10();
FuzzerInjectionPoint(39);
%OptimizeFunctionOnNextCall(f10);
FuzzerInjectionPoint(40);
f10();