
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C2 {

    5 = 1e-15;

}
FuzzerInjectionPoint(4);
new C2();
FuzzerInjectionPoint(5);
function f5(a6, a7) {
FuzzerInjectionPoint(6);
    class C9 {

        static #d = -2;

        static get b() {
FuzzerInjectionPoint(9);
        }

    }
FuzzerInjectionPoint(11);
    new C9();
FuzzerInjectionPoint(12);
    try { C9.hasOwnProperty(C9); } catch (e) {}
FuzzerInjectionPoint(13);
    try { C9(); } catch (e) {}
FuzzerInjectionPoint(14);
    const v14 = [4294967296,255,-11547194,-2041099974];
FuzzerInjectionPoint(15);
    const v15 = [33761,268435440,10,-4096,155754991,127,9007199254740992,9012,-9223372036854775807];
FuzzerInjectionPoint(16);
    try { v15.reduceRight(); } catch (e) {}
FuzzerInjectionPoint(17);
    [5,-29930,-2054766644,37328,5,3,-4,1000,-6807,-2147483647];
FuzzerInjectionPoint(18);
    class C18 extends C9 {

        get g() {
FuzzerInjectionPoint(20);
            try { C9.all(v15, this, -2, v14); } catch (e) {}
FuzzerInjectionPoint(21);
        }

    }
FuzzerInjectionPoint(23);
    C18.b = C18;
FuzzerInjectionPoint(24);
    C18.prototype = C18;
FuzzerInjectionPoint(25);
    new C18();
FuzzerInjectionPoint(26);
    new C18();
FuzzerInjectionPoint(27);
    new C18();
FuzzerInjectionPoint(28);
    Symbol.iterator;
FuzzerInjectionPoint(29);
    const v26 = {};
FuzzerInjectionPoint(30);
    [25981,4294967295,6,-7711,-2147483649,4];
FuzzerInjectionPoint(31);
    const v28 = [2,13,4,-6431,16,-1053085365,64,9007199254740991];
FuzzerInjectionPoint(32);
    try { v28.fill(); } catch (e) {}
FuzzerInjectionPoint(33);
    let v30 = [-829559078,10,7,1073741824,3,10038,3,-1333253819];
FuzzerInjectionPoint(34);
    const v31 = [16,-15,268435441,-10,0];
FuzzerInjectionPoint(35);
    try { v31.every(); } catch (e) {}
FuzzerInjectionPoint(36);
    function F33(a35, a36) {
FuzzerInjectionPoint(37);
        if (!new.target) { throw 'must be called with new'; }
FuzzerInjectionPoint(38);
        this.c = a36;
FuzzerInjectionPoint(39);
        this.e = v30;
FuzzerInjectionPoint(40);
    }
FuzzerInjectionPoint(41);
    F33.arguments = F33;
FuzzerInjectionPoint(42);
    const v37 = new F33();
FuzzerInjectionPoint(43);
    v37.c = v37;
FuzzerInjectionPoint(44);
    let v38 = new F33();
FuzzerInjectionPoint(45);
    ({"length":v30,...v38} = v31);
FuzzerInjectionPoint(46);
    class C39 extends F33 {

        7;

    }
FuzzerInjectionPoint(49);
    try { a6(127, f5); } catch (e) {}
FuzzerInjectionPoint(50);
}
FuzzerInjectionPoint(51);
f5(f5);
FuzzerInjectionPoint(52);
%OptimizeMaglevOnNextCall(f5);
FuzzerInjectionPoint(53);
f5();
FuzzerInjectionPoint(54);
[];