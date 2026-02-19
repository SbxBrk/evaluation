
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v1 = [f0,f0,f0,f0,f0];
FuzzerInjectionPoint(5);
function F2() {
FuzzerInjectionPoint(6);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
const v4 = new F2();
FuzzerInjectionPoint(9);
v4[-5] = v1;
FuzzerInjectionPoint(10);
const v8 = JSON.stringify(v4, [Infinity,1000.0,-997.36945870996,31912.744156542816,388814.7845805213,3.661727352743814e+307,-5.0,0.5921061467989669], "valueOf");
FuzzerInjectionPoint(11);
const v10 = /\u{12345}\u{23456}/dvi;
FuzzerInjectionPoint(12);
function f11() {
FuzzerInjectionPoint(13);
    let v12;
FuzzerInjectionPoint(14);
    try { v12 = JSON.parse(v8, f0); } catch (e) {}
FuzzerInjectionPoint(15);
    return v12;
FuzzerInjectionPoint(16);
}
FuzzerInjectionPoint(17);
v10[Symbol.toPrimitive] = f11;
FuzzerInjectionPoint(18);
class C15 extends Set {

    [v10] = v10;

}