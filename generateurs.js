/* Générateurs de questions : chaque fonction fabrique une question différente à chaque appel.
   Format : {d, q, o, r, e}. La bonne réponse est en 1re position ; l’application mélange les réponses. */
var GEN={};
function ri(a,b){return a+Math.floor(Math.random()*(b-a+1))}
function pk(a){return a[Math.floor(Math.random()*a.length)]}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);return b?gcd(b,a%b):a}
function sg(x){return String(x).replace(/-/g,"−")}
function fm(x){return sg(String(+x.toFixed(3)).replace(".",","))}
function fr(n,d){if(d<0){n=-n;d=-d}var g=gcd(n,d)||1;n/=g;d/=g;return sg(d===1?n:n+"/"+d)}
function H(l){return l==="Difficile"?2:l==="Moyen"?1:0}
var SUP="⁰¹²³⁴⁵⁶⁷⁸⁹";
function sup(n){return String(n).split("").map(function(c){return SUP[+c]}).join("")}
function mono(c,p){var s=(c===1&&p>0)?"":String(c);return s+(p===0?"":"x"+(p===1?"":sup(p)))}
function pol(cf){var n=cf.length-1,out="";cf.forEach(function(c,i){if(!c)return;var m=mono(Math.abs(c),n-i);out+=(out===""?(c<0?"−":""):(c<0?" − ":" + "))+m});return out||"0"}
function cx(a,b){var s="";if(a!==0)s+=a;if(b!==0){var t=Math.abs(b)===1?"i":Math.abs(b)+"i";s+=(s===""?(b<0?"-":""):(b<0?" - ":" + "))+t}return sg(s||"0")}
function angS(deg){deg=((deg%360)+360)%360;if(deg>180)deg-=360;if(deg===0)return"0";var n=deg,d=180,g=gcd(n,d);n/=g;d/=g;return (n<0?"−":"")+(Math.abs(n)===1?"":Math.abs(n))+"π"+(d===1?"":"/"+d)}
function mk(l,q,good,bad,e){var o=[String(good)];bad.forEach(function(b){b=String(b);if(o.indexOf(b)<0&&b.indexOf("NaN")<0&&b.indexOf("undefined")<0)o.push(b)});return o.length<4?null:{d:l,q:q,o:o.slice(0,4),r:0,e:e}}
var M="Terminale D|Mathématiques|",P="Terminale D|Physique-Chimie|",S="Terminale D|SVT|";
var T3=[[3,4,5],[5,12,13],[8,15,17],[7,24,25],[20,21,29],[6,8,10]];

GEN[M+"1. Fonctions numériques : définition et limites"]=[
function(l){var h=H(l),a=ri(1,6+3*h),d=ri(1,4+h),b=ri(1,9)*pk([1,-1]),c=ri(1,9),e=ri(1,9),g=fr(a,d);return mk(l,"lim(x→+∞) ("+pol([a,b,c])+") / ("+pol([d,0,e])+") = ?",g,["0","+∞","−∞",fr(b,d),fr(a,d+1),fr(d,a)],"Même degré : on garde les monômes de plus haut degré, "+a+"x² / "+d+"x², soit "+g+".")},
function(l){var a=ri(2,9+4*H(l));return mk(l,"lim(x→"+a+") (x² − "+a*a+") / (x − "+a+") = ?",2*a,[a,a*a,0,"+∞",a+2,2*a+1],"x² − "+a*a+" = (x − "+a+")(x + "+a+"). Après simplification, la limite est "+2*a+".")},
function(l){var a=ri(1,12);return Math.random()<.5?mk(l,"Ensemble de définition de √(x − "+a+") :","["+a+" ; +∞[",["]"+a+" ; +∞[","]−∞ ; "+a+"]","ℝ"],"Il faut x − "+a+" ≥ 0."):mk(l,"Ensemble de définition de √("+a+" − x) :","]−∞ ; "+a+"]",["["+a+" ; +∞[","]−∞ ; "+a+"[","ℝ"],"Il faut "+a+" − x ≥ 0.")},
function(l){var a=ri(1,9)*pk([1,-1]),b=ri(1,9),c=ri(1,9);return mk(l,"lim(x→+∞) ("+pol([a,0,-b,c])+") = ?",a>0?"+∞":"−∞",["+∞","−∞","0",sg(a)],"Le monôme de plus haut degré "+sg(a)+"x³ donne la limite.")},
function(l){var a=ri(1,9),b=ri(2,9),g=fr(a,b);return mk(l,"lim(x→0) sin("+(a===1?"":a)+"x) / ("+b+"x) = ?",g,["0","1",fr(b,a),String(a),String(b)],"sin(ax)/x tend vers a, donc la limite est "+g+".")}];

GEN[M+"3. Dérivabilité et dérivées"]=[
function(l){var a=ri(2,9),n=ri(2,5+2*H(l));return mk(l,"Dériver f(x) = "+mono(a,n)+" :",mono(a*n,n-1),[mono(a,n-1),mono(a*n,n),mono(a*(n-1),n-1),mono(a*n,n+1)],"(xⁿ)′ = n·xⁿ⁻¹ : on multiplie le coefficient par l’exposant.")},
function(l){var a=ri(1,6),b=ri(1,9)*pk([1,-1]),c=ri(1,9);return mk(l,"Dériver f(x) = "+pol([a,b,c])+" :",pol([2*a,b]),[pol([a,b]),pol([2*a,b,c]),pol([a,2*b]),pol([2*a,2*b])],"(ax²)′ = 2ax, (bx)′ = b et la dérivée d’une constante est 0.")},
function(l){var a=ri(1,5),b=ri(1,6)*pk([1,-1]),x=ri(1,5);return mk(l,"f(x) = "+pol([a,b,0])+". Calculer f′("+x+").",sg(2*a*x+b),[sg(a*x*x+b*x),sg(2*a*x),sg(a*x+b),sg(2*a*x-b)],"f′(x) = "+pol([2*a,b])+", donc f′("+x+") = "+sg(2*a*x+b)+".")},
function(l){var x=ri(1,9);return mk(l,"Équation de la tangente à f(x) = x² au point d’abscisse "+x+" :","y = "+pol([2*x,-x*x]),["y = "+pol([x,-x*x]),"y = "+pol([2*x,x*x]),"y = "+pol([2*x,-x])],"f′("+x+") = "+2*x+" et f("+x+") = "+x*x+" : y = "+2*x+"(x − "+x+") + "+x*x+".")},
function(l){var a=ri(1,5),b=ri(1,9),u=pol([a,b]);return mk(l,"Dériver f(x) = ("+u+")³ :",3*a+"("+u+")²",["3("+u+")²",3*a+"("+u+")³",a+"("+u+")²",6*a+"("+u+")²"],"(u³)′ = 3u′u², avec u′ = "+a+".")},
function(l){var a=ri(1,9);return mk(l,"Dériver f(x) = x(x + "+a+") :",pol([2,a]),[pol([1,a]),pol([2,2*a]),pol([2,0,a])],"f(x) = x² + "+a+"x, donc f′(x) = 2x + "+a+".")}];

GEN[M+"Nombres complexes 1 : forme algébrique, conjugué et module"]=[
function(l){var t=pk(T3),k=ri(1,2+H(l)),a=k*t[0]*pk([1,-1]),b=k*t[1]*pk([1,-1]);return mk(l,"Module de z = "+cx(a,b)+" :",k*t[2],[k*(t[0]+t[1]),k*t[0],k*t[1],k*t[2]+1],"|z| = √("+a*a+" + "+b*b+") = "+k*t[2]+".")},
function(l){var a=ri(1,5)*pk([1,-1]),b=ri(1,5)*pk([1,-1]),c=ri(1,5)*pk([1,-1]),d=ri(1,5)*pk([1,-1]);return mk(l,"("+cx(a,b)+")("+cx(c,d)+") = ?",cx(a*c-b*d,a*d+b*c),[cx(a*c+b*d,a*d+b*c),cx(a*c-b*d,a*d-b*c),cx(a*c,b*d),cx(a*c+b*d,a*d-b*c)],"On développe avec i² = −1 : partie réelle "+(a*c-b*d)+", partie imaginaire "+(a*d+b*c)+".")},
function(l){var n=ri(5,99),r=n%4;return mk(l,"i"+sup(n)+" = ?",["1","i","−1","−i"][r===0?0:r===1?1:r===2?2:3],["1","i","−1","−i"],"i⁴ = 1 et "+n+" = 4×"+Math.floor(n/4)+" + "+r+", donc i"+sup(n)+" = i"+sup(r)+".")},
function(l){var a=ri(1,6),b=ri(1,6);return mk(l,"("+cx(a,b)+")² = ?",cx(a*a-b*b,2*a*b),[cx(a*a+b*b,2*a*b),cx(a*a-b*b,a*b),cx(a*a+b*b,0),cx(a*a-b*b,2*a*b+1)],"(a + bi)² = a² − b² + 2abi.")},
function(l){var p=ri(1,5)*pk([1,-1]),q=ri(1,5)*pk([1,-1]),c=ri(1,4),d=ri(1,4)*pk([1,-1]);return mk(l,"("+cx(p*c-q*d,p*d+q*c)+") / ("+cx(c,d)+") = ?",cx(p,q),[cx(q,p),cx(p,-q),cx(-p,q),cx(p+1,q)],"On vérifie : ("+cx(p,q)+")("+cx(c,d)+") = "+cx(p*c-q*d,p*d+q*c)+".")},
function(l){var a=ri(1,9),b=ri(1,9)*pk([1,-1]);return Math.random()<.5?mk(l,"z + z̄ pour z = "+cx(a,b)+" :",2*a,[a,2*b,sg(2*b),a+b],"z + z̄ = 2Re(z) = "+2*a+"."):mk(l,"z·z̄ pour z = "+cx(a,b)+" :",a*a+b*b,[a*a-b*b,a+b,2*a*b,a*a],"z·z̄ = a² + b² = "+(a*a+b*b)+".")}];

GEN[M+"Nombres complexes 2 : argument, formes trigonométrique et exponentielle"]=[
function(l){var a=ri(1,5),s=pk([1,-1]);return mk(l,"Argument principal de z = "+cx(s*a,s*a)+" :",s>0?"π/4":"−3π/4",["π/4","−3π/4","3π/4","−π/4","π/2"],"z = "+a+"(1 + i)"+(s<0?" multiplié par −1":"")+" : "+(s>0?"arg = π/4.":"arg = π/4 + π, soit −3π/4."))},
function(l){var n=ri(2,15),dg=45*n;return mk(l,"Argument de (1 + i)"+sup(n)+" (dans ]−π ; π]) :",angS(dg),[angS(dg+45),angS(dg-45),angS(dg+90),angS(2*dg+45)],"arg(zⁿ) = n·arg z = "+n+" × π/4.")},
function(l){var n=2*ri(1,5+H(l));return mk(l,"Module de (1 + i)"+sup(n)+" :",Math.pow(2,n/2),[n,Math.pow(2,n),n*2,"√2","1"],"|1 + i| = √2, donc le module est (√2)"+sup(n)+" = "+Math.pow(2,n/2)+".")},
function(l){var k=ri(1,15);return mk(l,"e^(i·"+k+"π) = ?",k%2?"−1":"1",["1","−1","i","−i"],"e^(ikπ) = (−1)ᵏ.")},
function(l){var r=ri(2,9),d=pk([2,3,4,6]);return Math.random()<.5?mk(l,"Module de z = "+r+"·e^(iπ/"+d+") :",r,[d,r+d,r*d,1],"Dans r·e^(iθ), r est le module."):mk(l,"Argument de z = "+r+"·e^(iπ/"+d+") :","π/"+d,[String(d),String(r),"π/"+r,"π/"+(d+1)],"Dans r·e^(iθ), θ est l’argument.")}];

GEN[M+"Nombres complexes 3 : racines et équations dans ℂ"]=[
function(l){var a=ri(2,9);return mk(l,"Solutions de z² + "+a*a+" = 0 :","±"+a+"i",["±"+a,a+"i seulement","±"+a*a+"i","±"+(a+1)+"i"],"z² = −"+a*a+" = ("+a+"i)².")},
function(l){var a=ri(1,3),b=ri(-6,6)||1,c=ri(-5,5)||2;return mk(l,"Discriminant de "+pol([a,b,c])+" = 0 (en z) :",b*b-4*a*c,[b*b+4*a*c,b*b-2*a*c,Math.abs(b)-4*a*c,b*b-4*a*c+1],"Δ = b² − 4ac = "+(b*b-4*a*c)+".")},
function(l){var p=ri(1,9),q=ri(1,9);if(p===q)q=p+1;return mk(l,"Solutions de z² − "+(p+q)+"z + "+p*q+" = 0 :",p+" et "+q,["−"+p+" et −"+q,p+" et −"+q,(p+q)+" et "+p*q,(p+1)+" et "+(q+1)],"La somme vaut "+(p+q)+" et le produit "+p*q+".")},
function(l){var a=ri(1,6),b=ri(1,6);return mk(l,"Solutions de z² − "+2*a+"z + "+(a*a+b*b)+" = 0 :",cx(a,b)+" et "+cx(a,-b),[cx(-a,b)+" et "+cx(-a,-b),cx(b,a)+" et "+cx(b,-a),(a+b)+" et "+(a-b)],"Δ = −"+4*b*b+" : z = "+a+" ± "+b+"i.")}];

GEN[M+"Suites numériques"]=[
function(l){var u=ri(-5,10),r=ri(2,9)*pk([1,-1]),n=ri(5,20+10*H(l));return mk(l,"Suite arithmétique : u₀ = "+u+" et raison "+sg(r)+". Calculer u"+n+" :",sg(u+n*r),[sg(u+(n-1)*r),sg(u+(n+1)*r),sg(u*r*n),sg(n*r)],"uₙ = u₀ + n·r.")},
function(l){var u=ri(1,5),q=pk([2,3]),n=ri(3,5+H(l));return mk(l,"Suite géométrique : u₀ = "+u+" et raison "+q+". Calculer u"+n+" :",u*Math.pow(q,n),[u*Math.pow(q,n-1),u*q*n,u+n*q,u*Math.pow(q,n+1)],"uₙ = u₀·qⁿ.")},
function(l){var u=ri(1,9),r=ri(1,6),n=pk([3,5,7,9,11]);return mk(l,"Suite arithmétique u₀ = "+u+", raison "+r+". Calculer u₀ + u₁ + … + u"+n+" :",(n+1)*(2*u+n*r)/2,[n*(2*u+n*r)/2,(n+1)*(u+n*r),(2*u+n*r),(n+1)*(2*u+n*r)/2+r],"S = (n + 1)(u₀ + uₙ)/2 = "+(n+1)+" × "+(2*u+n*r)+" / 2.")},
function(l){var r=ri(2,8),p=ri(1,5),q=p+ri(2,5),u=ri(1,9)+r*p;return mk(l,"Suite arithmétique : u"+p+" = "+u+" et u"+q+" = "+(u+(q-p)*r)+". Quelle est la raison ?",r,[r+1,r-1,u,r*2],"r = (u"+q+" − u"+p+") / ("+q+" − "+p+").")},
function(l){var u=ri(1,4),q=pk([2,3]),n=ri(2,5);return mk(l,"Suite géométrique u₀ = "+u+", q = "+q+". Calculer u₀ + … + u"+n+" :",u*(Math.pow(q,n+1)-1)/(q-1),[u*(Math.pow(q,n)-1)/(q-1),u*Math.pow(q,n+1),u*(Math.pow(q,n+1)+1)/(q-1),u*(Math.pow(q,n+1)-1)],"S = u₀(q^(n+1) − 1)/(q − 1).")}];

GEN[M+"Logarithme népérien"]=[
function(l){var k=ri(2,9)*pk([1,-1]);return mk(l,"ln(e^"+sg(k)+") = ?",sg(k),[sg(-k),"1","e","0"],"ln(eˣ) = x.")},
function(l){var a=ri(1,9);return mk(l,"ln(x − "+a+") existe pour :","x > "+a,["x ≥ "+a,"x < "+a,"x > 0","x > "+(a+1)],"Il faut x − "+a+" > 0.")},
function(l){var a=pk([2,3,5,7]),b=pk([2,3,5,11]);return mk(l,"ln "+a+" + ln "+b+" = ?","ln "+a*b,["ln "+(a+b),"(ln "+a+")(ln "+b+")","ln "+(a*b+1),"ln "+Math.abs(a-b||1)],"ln a + ln b = ln(ab).")},
function(l){var a=pk([2,3,5,7]),n=ri(2,5);return mk(l,"ln("+a+sup(n)+") = ?",n+" ln "+a,["(ln "+a+")"+sup(n),"ln "+a+" + "+n,"ln("+n*a+")",a+" ln "+n],"ln(aⁿ) = n·ln a.")},
function(l){var k=ri(1,6);return mk(l,"Résoudre ln x = "+k+" :","x = e"+sup(k),["x = "+k+"e","x = ln "+k,"x = "+k,"x = e"],"ln x = k équivaut à x = eᵏ.")}];

GEN[M+"Fonction exponentielle"]=[
function(l){var a=ri(1,9),b=ri(1,9);return mk(l,"e^"+a+" × e^"+b+" = ?","e^"+(a+b),["e^"+a*b,"2e^"+(a+b),"e^"+Math.abs(a-b||1),"e^"+(a+b+1)],"eᵃ·eᵇ = eᵃ⁺ᵇ.")},
function(l){var a=ri(2,6),n=ri(2,6);return mk(l,"(e^"+a+")"+sup(n)+" = ?","e^"+a*n,["e^"+(a+n),"e^"+Math.pow(a,n),n+"e^"+a,"e^"+(a*n+1)],"(eᵃ)ⁿ = eⁿᵃ.")},
function(l){var k=ri(2,9);return mk(l,"Dériver f(x) = e^("+k+"x) :",k+"e^("+k+"x)",["e^("+k+"x)",k+"x·e^("+k+"x)","e^"+k,(k-1)+"e^("+k+"x)"],"(e^u)′ = u′·e^u, avec u′ = "+k+".")},
function(l){var a=ri(3,12),b=ri(1,a-1);return mk(l,"e^"+a+" / e^"+b+" = ?","e^"+(a-b),["e^"+(a+b),"e^"+a/b,"e^"+(a-b+1),"1"],"eᵃ/eᵇ = eᵃ⁻ᵇ.")}];

GEN[P+"Mécanique 1 : incertitudes sur les grandeurs physiques"]=[
function(l){var m=ri(10,60),x=ri(1,5)/10,y=ri(1,5)/10+0.1;return mk(l,"Quatre mesures : "+fm(m-x)+" ; "+fm(m+x)+" ; "+fm(m-y)+" ; "+fm(m+y)+". Valeur approchée (moyenne) :",m,[m+x,m-y,m+1,m-1],"La somme vaut "+4*m+", la moyenne est "+m+".")},
function(l){var a=pk([20,40,50,100,200]),d=pk([0.5,1,2,4]);return mk(l,"On mesure A = "+a+" ± "+fm(d)+". Incertitude relative :",fm(d/a*100)+" %",[fm(d)+" %",fm(a/d)+" %",fm(d/a)+" %",fm(d/a*1000)+" %"],"ΔA / a = "+fm(d)+" / "+a+" = "+fm(d/a*100)+" %.")}];

GEN[P+"Mécanique 2 : cinématique du point (notions et vecteurs)"]=[
function(l){var t=pk(T3),k=ri(1,2);return mk(l,"Vecteur vitesse de composantes ("+k*t[0]+" ; "+k*t[1]+") m/s. Valeur de la vitesse :",k*t[2]+" m/s",[k*(t[0]+t[1])+" m/s",k*t[0]+" m/s",k*t[1]+" m/s",(k*t[2]+1)+" m/s"],"v = √("+k*t[0]*k*t[0]+" + "+k*t[1]*k*t[1]+") = "+k*t[2]+".")},
function(l){var v=pk([36,54,72,90,108,144]);return mk(l,"Convertir "+v+" km/h en m/s :",v/3.6+" m/s",[v/3+" m/s",v*3.6+" m/s",v/36+" m/s",v/3.6+1+" m/s"],"On divise par 3,6.")},
function(l){var a=ri(1,6),b=ri(1,5);return mk(l,"x(t) = "+a+"t² + "+b+"t. Vitesse instantanée à t = 2 s :",(4*a+b)+" m/s",[(2*a+b)+" m/s",(4*a+2*b)+" m/s",(a*4+b*2)+" m/s ",(a+b)+" m/s"],"v(t) = 2at + b = "+(4*a+b)+".")}];

GEN[P+"Mécanique 3 : mouvements rectilignes"]=[
function(l){var x=ri(-10,20),v=ri(2,15),t=ri(2,12);return mk(l,"MRU : x₀ = "+sg(x)+" m, v = "+v+" m/s. Position à t = "+t+" s :",sg(x+v*t)+" m",[sg(v*t)+" m",sg(x+v+t)+" m",sg(x*t+v)+" m",sg(x+v*t+v)+" m"],"x(t) = v·t + x₀.")},
function(l){var v0=ri(0,10),a=ri(1,5),t=ri(2,9);return mk(l,"MRUV : v₀ = "+v0+" m/s et a = "+a+" m/s². Vitesse à t = "+t+" s :",v0+a*t+" m/s",[a*t+" m/s",v0+t+" m/s",v0*a+t+" m/s",v0+a*t+a+" m/s"],"v(t) = a·t + v₀.")},
function(l){var c=pk([[10,2],[20,5],[12,3],[30,5],[8,4],[16,4],[24,6],[6,3]]);return mk(l,"Départ du repos, a = "+c[1]+" m/s². Distance parcourue pour atteindre "+c[0]+" m/s :",c[0]*c[0]/(2*c[1])+" m",[c[0]*c[0]/c[1]+" m",c[0]/c[1]+" m",c[0]*c[1]+" m",c[0]*c[0]/(2*c[1])+c[1]+" m"],"v² = 2ad donne d = v² / (2a).")},
function(l){var a=pk([2,4,6]),t=ri(1,6),v0=ri(0,8),x0=ri(0,10);return mk(l,"x(t) = "+a/2+"t² + "+v0+"t + "+x0+". Position à t = "+t+" s :",(a/2*t*t+v0*t+x0)+" m",[(a*t*t+v0*t+x0)+" m",(a/2*t*t+v0+x0)+" m",(a/2*t+v0*t+x0)+" m",(a/2*t*t+v0*t)+" m"],"On remplace t par "+t+".")}];

GEN[P+"Mécanique 4 : mouvement circulaire uniforme (MCU)"]=[
function(l){var N=ri(1,10);return mk(l,"Un mobile tourne à "+N+" tr/s. Vitesse angulaire :",(2*N===1?"":2*N)+"π rad/s",[N+"π rad/s",(4*N)+"π rad/s",(N+1)+"π rad/s",(2*N+2)+"π rad/s"],"ω = 2πN.")},
function(l){var R=pk([0.5,1,2,0.2]),w=pk([2,4,5,10]);return mk(l,"R = "+fm(R)+" m et ω = "+w+" rad/s. Vitesse linéaire :",fm(R*w)+" m/s",[fm(w/R)+" m/s",fm(R+w)+" m/s",fm(R*w*w)+" m/s",fm(R*w*2)+" m/s"],"v = R·ω.")},
function(l){var R=pk([0.5,1,2,0.2]),w=pk([2,4,5,10]);return mk(l,"R = "+fm(R)+" m et ω = "+w+" rad/s. Accélération centripète :",fm(R*w*w)+" m/s²",[fm(R*w)+" m/s²",fm(w*w/R)+" m/s²",fm(R*w*w*2)+" m/s²",fm(R*w+w)+" m/s²"],"aN = R·ω².")},
function(l){var k=pk([1,2,4,5,8]);return mk(l,"ω = "+(k===1?"":k)+"π rad/s. Période :",fm(2/k)+" s",[fm(k/2)+" s",fm(2*k)+" s",fm(1/k)+" s",fm(2/k+1)+" s"],"T = 2π / ω.")}];

GEN[P+"Mécanique 5 : mouvement circulaire uniformément varié (MCUV)"]=[
function(l){var a=ri(1,5),w0=ri(0,6),t=ri(2,8);return mk(l,"θ̈ = "+a+" rad/s² et ω₀ = "+w0+" rad/s. Vitesse angulaire à t = "+t+" s :",(w0+a*t)+" rad/s",[(a*t)+" rad/s",(w0+t)+" rad/s",(w0*a+t)+" rad/s",(w0+a*t+a)+" rad/s"],"ω = θ̈·t + ω₀.")},
function(l){var c=pk([[10,5],[6,2],[8,4],[12,2],[20,5],[4,2]]);return mk(l,"Départ du repos avec θ̈ = "+c[1]+" rad/s². Angle balayé pour atteindre "+c[0]+" rad/s :",c[0]*c[0]/(2*c[1])+" rad",[c[0]*c[0]/c[1]+" rad",c[0]/c[1]+" rad",c[0]*c[1]+" rad",c[0]*c[0]/(2*c[1])+c[1]+" rad"],"ω² = 2θ̈θ.")},
function(l){var a=pk([2,4,6]),t=ri(1,6);return mk(l,"Départ du repos avec θ̈ = "+a+" rad/s². Angle balayé à t = "+t+" s :",(a/2*t*t)+" rad",[(a*t*t)+" rad",(a*t)+" rad",(a/2*t)+" rad",(a/2*t*t+a)+" rad"],"θ = ½θ̈t².")}];

GEN[P+"Mécanique 6 : mouvement sinusoïdal"]=[
function(l){var k=pk([1,2,4,5,10]);return mk(l,"x(t) = Xm·cos("+(k===1?"":k)+"πt). Période :",fm(2/k)+" s",[fm(k/2)+" s",fm(2*k)+" s",fm(1/k)+" s",fm(2/k+1)+" s"],"T = 2π / ω avec ω = "+k+"π.")},
function(l){var X=pk([0.1,0.2,0.5,1,2]),w=pk([2,3,4,5,10]);return mk(l,"Xm = "+fm(X)+" m et ω = "+w+" rad/s. Vitesse maximale :",fm(X*w)+" m/s",[fm(X*w*w)+" m/s",fm(X/w)+" m/s",fm(X+w)+" m/s",fm(X*w*2)+" m/s"],"vmax = Xm·ω.")},
function(l){var X=pk([0.1,0.2,0.5,1,2]),w=pk([2,3,4,5,10]);return mk(l,"Xm = "+fm(X)+" m et ω = "+w+" rad/s. Accélération maximale :",fm(X*w*w)+" m/s²",[fm(X*w)+" m/s²",fm(X/w/w)+" m/s²",fm(X*w*w*2)+" m/s²",fm(X+w*w)+" m/s²"],"amax = Xm·ω².")}];

GEN[P+"Dynamique de translation 1 : système, centre d’inertie, chocs"]=[
function(l){var m1=ri(1,4),m2=ri(1,4),t=ri(1,5);return mk(l,"Masses "+m1+" kg en x = 0 et "+m2+" kg en x = "+(m1+m2)*t+" m. Abscisse du centre d’inertie :",m2*t+" m",[(m1*t)+" m",(m1+m2)*t/2+" m",(m1+m2)*t+" m",m2*t+m1+" m"],"xG = m₂x₂ / (m₁ + m₂) = "+m2*t+".")},
function(l){var m1=ri(1,5),m2=ri(1,5),t=ri(1,5);return mk(l,"Choc mou : "+m1+" kg à "+(m1+m2)*t+" m/s contre "+m2+" kg au repos. Vitesse commune :",m1*t+" m/s",[m2*t+" m/s",(m1+m2)*t+" m/s",m1*t+m2+" m/s",(m1+m2)*t/2+" m/s"],"v = m₁v₁ / (m₁ + m₂) = "+m1*t+".")},
function(l){var m=ri(2,60),v=ri(2,15);return mk(l,"Quantité de mouvement d’un solide de "+m+" kg à "+v+" m/s :",m*v+" kg·m/s",[m+v+" kg·m/s",m/v+" kg·m/s",m*v*v+" kg·m/s",m*v/2+" kg·m/s"],"p = m·v.")}];

GEN[P+"Dynamique de translation 2 : les lois de Newton"]=[
function(l){var m=ri(1,10),a=ri(2,9);return mk(l,"Force résultante "+m*a+" N sur "+m+" kg. Accélération :",a+" m/s²",[m+" m/s²",m*a*m+" m/s²",a+m+" m/s²",m*a+" m/s²"],"a = F/m.")},
function(l){var m=ri(2,20),a=ri(2,9);return mk(l,"Un solide de "+m+" kg a une accélération de "+a+" m/s². Force résultante :",m*a+" N",[m+a+" N",m/a+" N",m*a*a+" N",m*a+m+" N"],"F = m·a.")},
function(l){var a=ri(2,6),t=ri(2,9);return mk(l,"Départ du repos, a = "+a+" m/s². Vitesse à t = "+t+" s :",a*t+" m/s",[a+t+" m/s",a*t*t+" m/s",a/t+" m/s",a*t+a+" m/s"],"v = a·t.")}];

GEN[S+"Synthèse des protéines"]=[
function(l){var b="ATCG",n=ri(4,6+H(l)),s="",c="",w="";for(var i=0;i<n;i++){var x=b[ri(0,3)];s+=x;c+={A:"U",T:"A",C:"G",G:"C"}[x];w+={A:"T",T:"A",C:"G",G:"C"}[x]}var sp=function(t){return t.split("").join(" ")];};return mk(l,"Brin d’ADN transcrit : "+sp(s)+". ARNm obtenu :",sp(c),[sp(w),sp(s.replace(/T/g,"U")),sp(c.split("").reverse().join(""))],"T→A, A→U, C→G, G→C.")},
function(l){var n=3*ri(2,12);return mk(l,"Un ARNm comporte "+n+" nucléotides. Combien de codons ?",n/3,[n,n*3,n/3+1,n-3],"Un codon = 3 nucléotides.")}];

GEN[S+"Génétique 1 : vocabulaire et lois de Mendel"]=[
function(l){var n=ri(1,5);return mk(l,"Un individu hétérozygote pour "+n+" gène(s) indépendant(s) forme combien de types de gamètes ?",Math.pow(2,n),[n,2*n,Math.pow(2,n)+1,n*n+1],"2ⁿ types de gamètes.")},
function(l){var N=4*ri(25,100);return mk(l,"F2 d’un monohybridisme (dominance absolue) : "+N+" individus. Nombre de phénotype dominant :",3*N/4,[N/4,N/2,3*N/4+10,N],"3/4 des individus sont dominants.")},
function(l){var N=16*ri(10,60);return mk(l,"F2 d’un dihybridisme (dominance absolue) : "+N+" individus. Nombre de double dominants (9/16) :",9*N/16,[3*N/16,N/16,3*N/4,9*N/16+N/16],"9/16 des individus ont les deux caractères dominants.")},
function(l){var N=2*ri(20,100);return mk(l,"Test-cross en monohybridisme : "+N+" descendants. Nombre de chaque phénotype :",N/2,[N/4,N,N/2+5,3*N/4],"Test-cross : 1/2 et 1/2.")}];

GEN[S+"Cartographie 2 : la carte topographique"]=[
function(l){var S1=pk([25000,50000,100000,200000]),d=ri(2,12);return mk(l,"Carte au 1/"+S1+" : "+d+" cm. Distance réelle :",fm(d*S1/100000)+" km",[fm(d*S1/1000)+" km",fm(d*S1/10000)+" km",fm(d*S1/100000*2)+" km",fm(d/S1)+" km"],"d × "+S1+" cm, puis conversion en km.")},
function(l){var n=pk([2,4,5,8,10]),e=pk([10,20,25,50]);return mk(l,"Deux courbes maîtresses d’altitudes "+100+" m et "+(100+n*e)+" m sont séparées par "+n+" intervalles. Équidistance :",e+" m",[n*e+" m",e*2+" m",e+n+" m",(n*e)/(n+1)+" m"],"ΔH / n = "+n*e+" / "+n+".")},
function(l){var p=pk([5,10,20,25]),dh=pk([20,40,50,100]);return mk(l,"Dénivelé de "+dh+" m sur une distance horizontale de "+dh*100/p+" m. Pente :",p+" %",[p*2+" %",fm(p/2)+" %",(p+5)+" %",fm(dh/p)+" %"],"P = ΔH/D × 100.")}];

GEN[S+"Tectonique 2 : dérive des continents et expansion océanique"]=[
function(l){var d=ri(1,20)*50,t=pk([5,10,25,50]);var half=d/t/10;return mk(l,"Un point est à "+d+" km de l’axe de la dorsale, sur des roches de "+t+" millions d’années. Vitesse d’expansion totale :",fm(half*2)+" cm/an",[fm(half)+" cm/an",fm(half*4)+" cm/an",fm(d/t)+" cm/an",fm(half*2+1)+" cm/an"],"1 km par million d’années = 0,1 cm/an. Vitesse d’un côté : "+fm(half)+" cm/an ; expansion : le double.")}];

GEN[S+"Divisions cellulaires 2 : la méiose"]=[
function(l){var k=ri(2,6);return mk(l,"Cellule 2n = "+2*k+". Nombre de combinaisons chromosomiques en anaphase I :",Math.pow(2,k),[2*k,k*k,Math.pow(2,k)+2,Math.pow(2,2*k)],"n = "+k+" paires : 2ⁿ combinaisons.")}];

GEN[S+"Reproduction 3 : cycle ovarien"]=[
function(l){var c=ri(24,32);return mk(l,"Cycle de "+c+" jours, phase lutéale de 14 jours. Jour de l’ovulation :","jour "+(c-14),["jour "+c,"jour 14","jour "+(c-7),"jour "+(c-13)],"Ovulation = durée du cycle − 14 jours.")}];
