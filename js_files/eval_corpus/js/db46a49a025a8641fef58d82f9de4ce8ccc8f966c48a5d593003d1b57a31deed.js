
// ############ INJECTION START MARKER ############
// Notify the fuzzer that we had control and we can start to mutated loads.
FuzzerInjectionPoint(1);
class C1 {

}
FuzzerInjectionPoint(3);
function f3() {
FuzzerInjectionPoint(4);
    const v5 = [4,-61572,9,1957989437,1073741824,128,-2];
FuzzerInjectionPoint(5);
    const v6 = v5[5];
FuzzerInjectionPoint(6);
    v5 >>> v6;
FuzzerInjectionPoint(7);
    let v8 = 4294967296;
FuzzerInjectionPoint(8);
    Date--;
FuzzerInjectionPoint(9);
    const v11 = ([1000000.0,0.0,0.04012685095241253,41.56262289961501,-1000000000.0,3.025650235887337]).fill;
FuzzerInjectionPoint(10);
    try { v11(v6); } catch (e) {}
FuzzerInjectionPoint(11);
    let v13;
FuzzerInjectionPoint(12);
    try { v13 = new v11(-7.807881000850014); } catch (e) {}
FuzzerInjectionPoint(13);
    v13 ?? v13;
FuzzerInjectionPoint(14);
    v11.call(v8);
FuzzerInjectionPoint(15);
    const v18 = {

        valueOf(a17) {
FuzzerInjectionPoint(17);
            %VerifyType(v8);
FuzzerInjectionPoint(18);
        },

    };
FuzzerInjectionPoint(20);
    for (let v19 = 0; v19 < 5; v19++) {
FuzzerInjectionPoint(21);
        let v20 = v5[v19];
FuzzerInjectionPoint(22);
        v8--;
FuzzerInjectionPoint(23);
        ("536870887").normalize();
FuzzerInjectionPoint(24);
        const t21 = "dNd";
FuzzerInjectionPoint(25);
        t21[2699094064] -= [255,8,-4,1,1318086974];
FuzzerInjectionPoint(26);
        v20++;
FuzzerInjectionPoint(27);
        ([v20,-163530867,v20]).toString()[3];
FuzzerInjectionPoint(28);
    }
FuzzerInjectionPoint(29);
}
FuzzerInjectionPoint(30);
f3();
FuzzerInjectionPoint(31);
f3();
FuzzerInjectionPoint(32);
%OptimizeMaglevOnNextCall(f3);
FuzzerInjectionPoint(33);
f3();