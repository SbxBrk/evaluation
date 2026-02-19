
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f0() {
FuzzerInjectionPoint(2);
    return f0;
FuzzerInjectionPoint(3);
}
FuzzerInjectionPoint(4);
const v2 = [4294967295,-45652,-9007199254740992,4096,9007199254740990] && f0;
FuzzerInjectionPoint(5);
const v3 = ~f0;
FuzzerInjectionPoint(6);
function F5(a7, a8) {
FuzzerInjectionPoint(7);
    if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(8);
    const v9 = [27100,3260,5];
FuzzerInjectionPoint(9);
    function f10() {
FuzzerInjectionPoint(10);
        function f11(a12) {
FuzzerInjectionPoint(11);
            return a12;
FuzzerInjectionPoint(12);
        }
FuzzerInjectionPoint(13);
        if (!v9) {
FuzzerInjectionPoint(14);
            ([f11,v2,v9,f10])[3];
FuzzerInjectionPoint(15);
            const v15 = [v9,v9];
FuzzerInjectionPoint(16);
            const v16 = [v15,v15];
FuzzerInjectionPoint(17);
            const v17 = {

                apply: f11,

                deleteProperty: f11,

                getPrototypeOf: Date,

                ownKeys: f11,

                preventExtensions: f0,

            };
FuzzerInjectionPoint(24);
            const v19 = new Proxy(v16, v17);
FuzzerInjectionPoint(25);
            v19.b = v19;
FuzzerInjectionPoint(26);
            a = f11;
FuzzerInjectionPoint(27);
            [-593641.7062515733,-678733.3036278861,-8.877810098506867];
FuzzerInjectionPoint(28);
            [-2.220446049250313e-16,-607.6011132737369];
FuzzerInjectionPoint(29);
            [-Infinity,-1e-15,275262.2963041547,1000000000000.0,1000000000000.0,2.0,5.0,2.829087034484738,2.0,1.7976931348623157e+308];
FuzzerInjectionPoint(30);
            WeakSet.length = WeakSet;
FuzzerInjectionPoint(31);
            const v25 = WeakSet();
FuzzerInjectionPoint(32);
            try { v25.delete(v3); } catch (e) {}
FuzzerInjectionPoint(33);
            function f27(a28, a29) {
FuzzerInjectionPoint(34);
                return v19;
FuzzerInjectionPoint(35);
            }
FuzzerInjectionPoint(36);
        }
FuzzerInjectionPoint(37);
        return F5;
FuzzerInjectionPoint(38);
    }
FuzzerInjectionPoint(39);
    f10();
FuzzerInjectionPoint(40);
    f10();
FuzzerInjectionPoint(41);
    %OptimizeMaglevOnNextCall(f10);
FuzzerInjectionPoint(42);
    f10();
FuzzerInjectionPoint(43);
}
FuzzerInjectionPoint(44);
new F5(F5, F5);