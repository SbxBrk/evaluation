
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
const v3 = [1.7976931348623157e+308,2.220446049250313e-16,3.3674019389119745e+307,-1.0172265298607036e+308,1000000000.0,-843598.0239878386,NaN,-131521.90257952223];
FuzzerInjectionPoint(2);
const v4 = [-4.529321569050541];
FuzzerInjectionPoint(3);
try { v4.concat(v3); } catch (e) {}
FuzzerInjectionPoint(4);
const v6 = [-2.220446049250313e-16,-1.0,342149.1815294691,-0.0,-663.1244478657703,0.107953428339987];
FuzzerInjectionPoint(5);
try { v6.some(v3); } catch (e) {}
FuzzerInjectionPoint(6);
let v8 = 952.5565971147553;
FuzzerInjectionPoint(7);
v8--;
FuzzerInjectionPoint(8);
1000000.0 * 1000000.0;
FuzzerInjectionPoint(9);
([4.0,-2.0,-1000000.0,-15583.561888016411,-0.0,5.0,-520675.21141511406,-1000000000.0])[2];
FuzzerInjectionPoint(10);
[-1000000.0,109709.44502773532,-1.7976931348623157e+308,818180.4345180257,1.6350661949234733e+308,830.5869468760059,-2.7121224184059134,-3.0];
FuzzerInjectionPoint(11);
([-8.080277424297002,5.0,1000000.0])[2];
FuzzerInjectionPoint(12);
function f19(a20) {
FuzzerInjectionPoint(13);
    a20 ?? a20;
FuzzerInjectionPoint(14);
    const v22 = {};
FuzzerInjectionPoint(15);
    v22.h = v22;
FuzzerInjectionPoint(16);
    v22[65536] = BigUint64Array;
FuzzerInjectionPoint(17);
    return v22;
FuzzerInjectionPoint(18);
}
FuzzerInjectionPoint(19);
f19();
FuzzerInjectionPoint(20);
f19();
FuzzerInjectionPoint(21);
%OptimizeFunctionOnNextCall(f19);
FuzzerInjectionPoint(22);
f19();
FuzzerInjectionPoint(23);
const v26 = {};
FuzzerInjectionPoint(24);
v26.b = v26;
FuzzerInjectionPoint(25);
let v27 = 65535n;
FuzzerInjectionPoint(26);
v27--;
FuzzerInjectionPoint(27);
class C29 {

    static {
FuzzerInjectionPoint(29);
        try { new this(); } catch (e) {}
FuzzerInjectionPoint(30);
        const v35 = {};
FuzzerInjectionPoint(31);
        v35.b = v35;
FuzzerInjectionPoint(32);
        const v36 = { execution: "async", type: "major" };
FuzzerInjectionPoint(33);
        gc();
FuzzerInjectionPoint(34);
    }

}
FuzzerInjectionPoint(36);
new C29();
FuzzerInjectionPoint(37);
const v39 = [-865879.4747004735];
FuzzerInjectionPoint(38);
function f40() {
FuzzerInjectionPoint(39);
    const v41 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(40);
    for (let v42 = 0; v42 < 5; v42++) {
FuzzerInjectionPoint(41);
        [v41];
FuzzerInjectionPoint(42);
    }
FuzzerInjectionPoint(43);
    const v48 = {

        a: -4294967295,

        ...v39,

        set b(a47) {
FuzzerInjectionPoint(47);
        },

    };
FuzzerInjectionPoint(49);
    const v50 = new Uint8ClampedArray();
FuzzerInjectionPoint(50);
    v50.valueOf = f19;
FuzzerInjectionPoint(51);
    v50[0] = v50;
FuzzerInjectionPoint(52);
}
FuzzerInjectionPoint(53);
f40();
FuzzerInjectionPoint(54);
const v52 = f40();
FuzzerInjectionPoint(55);
v52 ?? v52;
FuzzerInjectionPoint(56);
%OptimizeMaglevOnNextCall(f40);
FuzzerInjectionPoint(57);
f40();