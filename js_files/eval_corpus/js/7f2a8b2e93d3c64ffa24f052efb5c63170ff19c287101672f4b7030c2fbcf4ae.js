
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v0 = [-2.2250738585072014e-308,0.6837250679026303,9.48875885406877,NaN,1000000000.0,0.008298139922747305,733816.1804956626,NaN,-9.08421427197539,1.8307722082807116e+306];
FuzzerInjectionPoint(2);
function f1() {
FuzzerInjectionPoint(3);
    function F2(a4, a5) {
FuzzerInjectionPoint(4);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(5);
    }
FuzzerInjectionPoint(6);
    return F2;
FuzzerInjectionPoint(7);
}
FuzzerInjectionPoint(8);
v0[Symbol.toPrimitive] = f1;
FuzzerInjectionPoint(9);
const v10 = ("object")["LpLG3"];
FuzzerInjectionPoint(10);
const v11 = [Infinity,0.4761088559953277,1.775746044000269e+308,-5.0,121.20958743215851];
FuzzerInjectionPoint(11);
v11.numberingSystem = v0;
FuzzerInjectionPoint(12);
try { v11.toLocaleString(v10, v11); } catch (e) {}
FuzzerInjectionPoint(13);