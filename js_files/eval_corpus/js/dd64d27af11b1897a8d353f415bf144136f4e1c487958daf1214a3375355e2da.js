
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [-684754554,53703,-235892119,-45557,268435441,49358,128,6141,-840209500,2147483648];
FuzzerInjectionPoint(2);
v3[3] = v3;
FuzzerInjectionPoint(3);
const v4 = [-14];
FuzzerInjectionPoint(4);
try { v4.findIndex(v3); } catch (e) {}
FuzzerInjectionPoint(5);
[9007199254740990,-4,-128,-840388456,-2147483648,-611155095,9007199254740990,14,1537683284];
FuzzerInjectionPoint(6);
9007199254740991 >>> 9007199254740991;
FuzzerInjectionPoint(7);
class C11 {

    static {
FuzzerInjectionPoint(9);
        const v13 = {};
FuzzerInjectionPoint(10);
        v13.h = v13;
FuzzerInjectionPoint(11);
        const v15 = new Proxy(v3, v13);
FuzzerInjectionPoint(12);
        v15[5];
FuzzerInjectionPoint(13);
        const v17 = v15?.reduceRight;
FuzzerInjectionPoint(14);
        try { v17.call(-9007199254740991); } catch (e) {}
FuzzerInjectionPoint(15);
        try { new v17(v15); } catch (e) {}
FuzzerInjectionPoint(16);
    }

    #toString(a21, a22) {
FuzzerInjectionPoint(18);
        const v25 = new Array(3557);
FuzzerInjectionPoint(19);
        return v25;
FuzzerInjectionPoint(20);
    }

}
FuzzerInjectionPoint(22);
C11.g = C11;
FuzzerInjectionPoint(23);
C11.name = C11;
FuzzerInjectionPoint(24);
new C11();
FuzzerInjectionPoint(25);
const v27 = new C11();
FuzzerInjectionPoint(26);
const v28 = v27?.constructor;
FuzzerInjectionPoint(27);
try { new v28(); } catch (e) {}
FuzzerInjectionPoint(28);
const v30 = new C11();
FuzzerInjectionPoint(29);
const v31 = v30?.constructor;
FuzzerInjectionPoint(30);
try { new v31(); } catch (e) {}
FuzzerInjectionPoint(31);
const v33 = v30?.constructor;
FuzzerInjectionPoint(32);
try { new v33(); } catch (e) {}
FuzzerInjectionPoint(33);
-268435456 <= -268435456;
FuzzerInjectionPoint(34);
-268435456 >>> -268435456;
FuzzerInjectionPoint(35);
const v39 = [449.38450831539944,-1000000000.0,59.53626402819964,3.0,-1e-15,209053.91153648333];
FuzzerInjectionPoint(36);
v39[5] = v39;
FuzzerInjectionPoint(37);
-663532.7850352083 == -663532.7850352083;
FuzzerInjectionPoint(38);
const v42 = v39.splice();
FuzzerInjectionPoint(39);
const v56 = {

    toString(a44, a45, a46, a47) {
FuzzerInjectionPoint(41);
        a44 >>> a44;
FuzzerInjectionPoint(42);
        try { a46.findIndex(C11); } catch (e) {}
FuzzerInjectionPoint(43);
        a45 >>> a45;
FuzzerInjectionPoint(44);
        try { a46.values(); } catch (e) {}
FuzzerInjectionPoint(45);
        const v52 = a46.concat(-663532.7850352083);
FuzzerInjectionPoint(46);
        v52[0] = v52;
FuzzerInjectionPoint(47);
        const v53 = v52?.reduceRight;
FuzzerInjectionPoint(48);
        let v54;
FuzzerInjectionPoint(49);
        try { v54 = new v53(-663532.7850352083); } catch (e) {}
FuzzerInjectionPoint(50);
        v54 ?? v54;
FuzzerInjectionPoint(51);
        return v39;
FuzzerInjectionPoint(52);
    },

};
FuzzerInjectionPoint(54);
try { v56.toLocaleString(); } catch (e) {}
FuzzerInjectionPoint(55);
const v58 = v56.toString(-268435456, 1624, v42);
FuzzerInjectionPoint(56);
let v59;
FuzzerInjectionPoint(57);
try { v59 = v58.flat(); } catch (e) {}
FuzzerInjectionPoint(58);
v59[1];