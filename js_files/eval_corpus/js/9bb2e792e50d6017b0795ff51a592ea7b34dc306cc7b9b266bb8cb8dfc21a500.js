
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
}
FuzzerInjectionPoint(3);
[2.0,-1e-15,-25294.098527229857,1000000000.0,Infinity,0.8804651596747644,-223704.18701388256,3.087011705028452,5.0,1e-15];
FuzzerInjectionPoint(4);
[1000000000000.0,1000000000000.0,-7.870332925727186,0.7677986166692072,1000.0,-1000000.0,1.4785452604468775e+308,-540.682310530635];
FuzzerInjectionPoint(5);
[-2.0,0.3042314778016113,1.0,743.9851780068673];
FuzzerInjectionPoint(6);
function f8() {
FuzzerInjectionPoint(7);
    let v9 = undefined;
FuzzerInjectionPoint(8);
    v9 = 13;
FuzzerInjectionPoint(9);
    const v11 = new ArrayBuffer();
FuzzerInjectionPoint(10);
    const v13 = new DataView(v11);
FuzzerInjectionPoint(11);
    try { v13.setInt16(-9007199254740990, -9007199254740990); } catch (e) {}
FuzzerInjectionPoint(12);
    try { v13.getInt32(); } catch (e) {}
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
f8();
FuzzerInjectionPoint(15);
f8();
FuzzerInjectionPoint(16);
%OptimizeMaglevOnNextCall(f8);
FuzzerInjectionPoint(17);
f8();
FuzzerInjectionPoint(18);