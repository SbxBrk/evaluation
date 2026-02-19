
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [0.3404125515056595,-7.148168457082472e+307,-801.8990533487378,0.3404125515056595];
FuzzerInjectionPoint(2);
v3[1];
FuzzerInjectionPoint(3);
const v5 = [v3];
FuzzerInjectionPoint(4);
const v6 = [v3,-801.8990533487378,v5];
FuzzerInjectionPoint(5);
try { v6.copyWithin(-7.148168457082472e+307, 0.3404125515056595); } catch (e) {}
FuzzerInjectionPoint(6);
-3115n + -3115n;
FuzzerInjectionPoint(7);
function F12(a14, a15, a16, a17) {
FuzzerInjectionPoint(8);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(9);
    const v18 = this?.constructor;
FuzzerInjectionPoint(10);
    try { new v18(a14, this, a14, this); } catch (e) {}
FuzzerInjectionPoint(11);
    const v20 = a16?.constructor;
FuzzerInjectionPoint(12);
    try { new v20(-3115n); } catch (e) {}
FuzzerInjectionPoint(13);
}
FuzzerInjectionPoint(14);
new F12(-7.148168457082472e+307, v5, F12, 536870912n);
FuzzerInjectionPoint(15);
new F12(-801.8990533487378, v6, 536870912n, 512n);
FuzzerInjectionPoint(16);
function f24() {
FuzzerInjectionPoint(17);
}
FuzzerInjectionPoint(18);
const v26 = ([17631,59285,9007199254740990]).unshift(f24);
FuzzerInjectionPoint(19);
2 !== 2;
FuzzerInjectionPoint(20);
const v31 = new Int16Array(v26, 0, 2);
FuzzerInjectionPoint(21);
v31.constructor;
FuzzerInjectionPoint(22);