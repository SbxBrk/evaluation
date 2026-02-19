
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
function f2() {
FuzzerInjectionPoint(2);
    class C4 {

    }
FuzzerInjectionPoint(4);
    C4.bind();
FuzzerInjectionPoint(5);
    C4.constructor;
FuzzerInjectionPoint(6);
    new C4();
FuzzerInjectionPoint(7);
    const v8 = new C4();
FuzzerInjectionPoint(8);
    const v9 = v8.__lookupGetter__;
FuzzerInjectionPoint(9);
    try { v9(); } catch (e) {}
FuzzerInjectionPoint(10);
    function f11() {
FuzzerInjectionPoint(11);
        return f11;
FuzzerInjectionPoint(12);
    }
FuzzerInjectionPoint(13);
    f11();
FuzzerInjectionPoint(14);
    %OptimizeMaglevOnNextCall(f11);
FuzzerInjectionPoint(15);
    [34169,-49119,64139,2147483649,-1657008867,13,1073741823,784891619];
FuzzerInjectionPoint(16);
    [2,-976684843,268435439,-563098532];
FuzzerInjectionPoint(17);
    [1,257,-4294967295];
FuzzerInjectionPoint(18);
    [2147483649,-209080503,127,-8,268435439,9007199254740991,-2005872875,1798928296,16];
FuzzerInjectionPoint(19);
    ([64,536870887,129,-25338,2,11]).flat();
FuzzerInjectionPoint(20);
    [26182,-9223372036854775807,13,-1,10,-1647,9,302352815,1];
FuzzerInjectionPoint(21);
    function f20(a21, a22, a23) {
FuzzerInjectionPoint(22);
        a23 & a23;
FuzzerInjectionPoint(23);
        const v28 = {

            [a21](a26, a27) {
FuzzerInjectionPoint(25);
            },

        };
FuzzerInjectionPoint(27);
        v28?.toLocaleString;
FuzzerInjectionPoint(28);
        v28.undefined();
FuzzerInjectionPoint(29);
        return a21;
FuzzerInjectionPoint(30);
    }
FuzzerInjectionPoint(31);
    let v31;
FuzzerInjectionPoint(32);
    try { v31 = f20(f20, 43323, 43323); } catch (e) {}
FuzzerInjectionPoint(33);
    v31 ?? v31;
FuzzerInjectionPoint(34);
    const v33 = f20();
FuzzerInjectionPoint(35);
    v33 ?? v33;
FuzzerInjectionPoint(36);
    const v35 = f20();
FuzzerInjectionPoint(37);
    v35 ?? v35;
FuzzerInjectionPoint(38);
    %OptimizeFunctionOnNextCall(f20);
FuzzerInjectionPoint(39);
    const v37 = f20();
FuzzerInjectionPoint(40);
    v37 ?? v37;
FuzzerInjectionPoint(41);
    constructor();
FuzzerInjectionPoint(42);
}
FuzzerInjectionPoint(43);
f2();
FuzzerInjectionPoint(44);
f2("pBoLL", 55346n);
FuzzerInjectionPoint(45);
%OptimizeMaglevOnNextCall(f2);
FuzzerInjectionPoint(46);
f2();