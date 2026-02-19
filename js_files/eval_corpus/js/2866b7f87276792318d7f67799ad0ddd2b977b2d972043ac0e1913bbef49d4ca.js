
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
[-5.821274729682296e+307,-1000000000.0,-1000.0,-1000000.0,2.220446049250313e-16,-Infinity,1e-15,288.14106161941186,-6.754939118987451];
FuzzerInjectionPoint(2);
[-812.9303638267849,1.0,7.989092935093957e+307,0.29260865394460944,-50220.48381270631,3.0,608077.8737280802,158.20450778304985,1.7976931348623157e+308,412.5018681611525];
FuzzerInjectionPoint(3);
[1.7976931348623157e+308,9.488988684526294,5.537810966329244e+307,368844.90314120543,-731588.0178214503,-2.2250738585072014e-308,1000000000.0,2.220446049250313e-16];
FuzzerInjectionPoint(4);
function f7() {
FuzzerInjectionPoint(5);
    let v8 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(6);
    for (let v9 = 0; v9 < 5; v9++) {
FuzzerInjectionPoint(7);
        v9 + v9;
FuzzerInjectionPoint(8);
        v9++;
FuzzerInjectionPoint(9);
        v8--;
FuzzerInjectionPoint(10);
        const v13 = v8 != v8;
FuzzerInjectionPoint(11);
        v13 || v13;
FuzzerInjectionPoint(12);
        class C15 {

        }
FuzzerInjectionPoint(14);
        const v16 = {};
FuzzerInjectionPoint(15);
        function f17() {
FuzzerInjectionPoint(16);
            return f17;
FuzzerInjectionPoint(17);
        }
FuzzerInjectionPoint(18);
    }
FuzzerInjectionPoint(19);
    function f18(a19, a20, a21) {
FuzzerInjectionPoint(20);
    }
FuzzerInjectionPoint(21);
    f18.caller;
FuzzerInjectionPoint(22);
}
FuzzerInjectionPoint(23);
f7();
FuzzerInjectionPoint(24);
f7();
FuzzerInjectionPoint(25);
%OptimizeMaglevOnNextCall(f7);
FuzzerInjectionPoint(26);
f7();